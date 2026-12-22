import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { pictureExtension, savePicture } from "../utils/pictureFiles.js";

// EduCore roles: admin, instructor, student
export async function createUsersTable() {
    await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(150) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'student'
CHECK (role IN ('admin', 'instructor', 'student')),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
    // Added later: public path of the picture (/uploads/profile-pictures/...).
    // Required for students and instructors, optional for admins.
    await pool.query(
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_picture TEXT",
    );
}

// Pictures used to be saved inside the database as text (data:image/png;base64,...).
// This moves any old ones into backend/uploads/. It has nothing to do after that.
export async function movePicturesToFiles() {
    const result = await pool.query(
        "SELECT id, profile_picture FROM users WHERE profile_picture LIKE 'data:%'",
    );
    for (const user of result.rows) {
        const buffer = Buffer.from(user.profile_picture.split(",")[1] ?? "", "base64");
        if (!pictureExtension(buffer)) continue;
        await updateProfilePicture(user.id, await savePicture(buffer));
    }
}

const PUBLIC_COLUMNS = "id, name, email, role, profile_picture, created_at";

export async function findByEmail(email) {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
        email,
    ]);
    return result.rows[0];
}

export async function findById(id) {
    const result = await pool.query(
        `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
        [id],
    );
    return result.rows[0];
}

// Sign-ups are always students. Admins can pick another role when they add a user.
export async function createUser({ name, email, passwordHash, role = "student", profilePicture }) {
    const result = await pool.query(
        `INSERT INTO users (name, email, password_hash, role, profile_picture)
VALUES ($1, $2, $3, $4, $5)
RETURNING ${PUBLIC_COLUMNS}`,
        [name, email, passwordHash, role, profilePicture],
    );
    return result.rows[0];
}

// Set or remove (null) a user's profile picture
export async function updateProfilePicture(id, profilePicture) {
    const result = await pool.query(
        `UPDATE users SET profile_picture = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
        [profilePicture, id],
    );
    return result.rows[0];
}

// Includes the password hash, so only use it to check a password
export async function findPasswordHash(id) {
    const result = await pool.query("SELECT password_hash FROM users WHERE id = $1", [id]);
    return result.rows[0]?.password_hash;
}

// Update a user's own details. passwordHash = null keeps the old password.
export async function updateUser(id, { name, email, passwordHash = null }) {
    const result = await pool.query(
        `UPDATE users
SET name = $1, email = $2, password_hash = COALESCE($3, password_hash)
WHERE id = $4
RETURNING ${PUBLIC_COLUMNS}`,
        [name, email, passwordHash, id],
    );
    return result.rows[0];
}

// Also deletes the user's courses and announcements (ON DELETE CASCADE)
export async function deleteUser(id) {
    const result = await pool.query("DELETE FROM users WHERE id = $1", [id]);
    return result.rowCount > 0;
}

export async function countAdmins() {
    const result = await pool.query(
        "SELECT COUNT(*)::int AS total FROM users WHERE role = 'admin'",
    );
    return result.rows[0].total;
}

// Default admin so someone can log in and manage roles.
// Change these in .env (ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME).
export async function seedDefaultAdmin() {
    const name = process.env.ADMIN_NAME || "Admin";
    const email = (process.env.ADMIN_EMAIL || "admin@educore.test").toLowerCase();
    const password = process.env.ADMIN_PASSWORD || "Admin@123";

    const existing = await findByEmail(email);
    if (existing) {
        return;
    }
    const passwordHash = await bcrypt.hash(password, 10);
    await pool.query(
        `INSERT INTO users (name, email, password_hash, role)
VALUES ($1, $2, $3, 'admin')`,
        [name, email, passwordHash],
    );
    console.log(`Default admin created: ${email}`);
}

// Admin: one page of users, optionally filtered by a search word and a role.
// Also returns how many users match in total, so the page can show page numbers.
export async function listUsers({ search, role, page, limit }) {
    const conditions = [];
    const values = [];
    if (search) {
        // % and _ mean "anything" in ILIKE, so escape them to search for the real character
        values.push(`%${search.replace(/[\\%_]/g, "\\$&")}%`);
        conditions.push(`(name ILIKE $${values.length} OR email ILIKE $${values.length})`);
    }
    if (role) {
        values.push(role);
        conditions.push(`role = $${values.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const count = await pool.query(`SELECT COUNT(*)::int AS total FROM users ${where}`, values);
    const result = await pool.query(
        `SELECT ${PUBLIC_COLUMNS},
(SELECT COUNT(*)::int FROM courses c WHERE c.instructor_id = users.id) AS course_count
FROM users ${where}
ORDER BY created_at DESC, id DESC
LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
        [...values, limit, (page - 1) * limit],
    );
    return { users: result.rows, total: count.rows[0].total };
}

// Admin: change a user's name, email, role and picture together
export async function updateUserByAdmin(id, { name, email, role, profilePicture }) {
    const result = await pool.query(
        `UPDATE users SET name = $1, email = $2, role = $3, profile_picture = $4
WHERE id = $5
RETURNING ${PUBLIC_COLUMNS}`,
        [name, email, role, profilePicture, id],
    );
    return result.rows[0];
}

// Admin: promote or demote a user
export async function updateRole(id, role) {
    const result = await pool.query(
        `UPDATE users SET role = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
        [role, id],
    );
    return result.rows[0];
}
