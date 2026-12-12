import bcrypt from "bcryptjs";
import pool from "../config/db.js";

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
}

const PUBLIC_COLUMNS = "id, name, email, role, created_at";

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

export async function createUser(name, email, passwordHash) {
    const result = await pool.query(
        `INSERT INTO users (name, email, password_hash)
VALUES ($1, $2, $3)
RETURNING ${PUBLIC_COLUMNS}`,
        [name, email, passwordHash],
    );
    return result.rows[0];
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

// Admin: list users, optionally filtered by a search word and a role
export async function listUsers({ search, role } = {}) {
    const conditions = [];
    const values = [];
    if (search) {
        values.push(`%${search}%`);
        conditions.push(`(name ILIKE $${values.length} OR email ILIKE $${values.length})`);
    }
    if (role) {
        values.push(role);
        conditions.push(`role = $${values.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await pool.query(
        `SELECT ${PUBLIC_COLUMNS} FROM users ${where} ORDER BY created_at DESC, id DESC`,
        values,
    );
    return result.rows;
}

// Admin: promote or demote a user
export async function updateRole(id, role) {
    const result = await pool.query(
        `UPDATE users SET role = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
        [role, id],
    );
    return result.rows[0];
}
