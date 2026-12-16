import pool from "../config/db.js";
import { ROLES } from "../constants/roles.js";

export async function createAnnouncementsTable() {
    await pool.query(`
CREATE TABLE IF NOT EXISTS announcements (
id SERIAL PRIMARY KEY,
course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
title VARCHAR(150) NOT NULL,
message TEXT NOT NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
updated_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

// Every announcement query also returns the course title, the course's
// teacher and the author's name
const SELECT_ANNOUNCEMENT = `
SELECT a.id, a.course_id, c.title AS course_title, c.instructor_id,
a.author_id, u.name AS author_name, a.title, a.message,
a.created_at, a.updated_at
FROM announcements a
JOIN courses c ON c.id = a.course_id
JOIN users u ON u.id = a.author_id`;

// CREATE
export async function createAnnouncement(authorId, { courseId, title, message }) {
    const result = await pool.query(
        `INSERT INTO announcements (course_id, author_id, title, message)
VALUES ($1, $2, $3, $4)
RETURNING id`,
        [courseId, authorId, title, message],
    );
    return findAnnouncementById(result.rows[0].id);
}

// READ: what a user can see depends on their role
//   admin      -> every announcement
//   instructor -> announcements on their own courses
//   student    -> announcements on published courses
export async function listAnnouncementsFor(user, { courseId } = {}) {
    const conditions = [];
    const values = [];
    if (user.role === ROLES.INSTRUCTOR) {
        values.push(user.id);
        conditions.push(`c.instructor_id = $${values.length}`);
    } else if (user.role === ROLES.STUDENT) {
        conditions.push("c.status = 'published'");
    }
    if (courseId) {
        values.push(courseId);
        conditions.push(`a.course_id = $${values.length}`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await pool.query(
        `${SELECT_ANNOUNCEMENT} ${where} ORDER BY a.created_at DESC, a.id DESC`,
        values,
    );
    return result.rows;
}

// READ: one announcement
export async function findAnnouncementById(id) {
    const result = await pool.query(`${SELECT_ANNOUNCEMENT} WHERE a.id = $1`, [id]);
    return result.rows[0];
}

// UPDATE
export async function updateAnnouncement(id, { title, message }) {
    const result = await pool.query(
        `UPDATE announcements SET title = $1, message = $2, updated_at = NOW()
WHERE id = $3 RETURNING id`,
        [title, message, id],
    );
    return result.rowCount ? findAnnouncementById(id) : null;
}

// DELETE
export async function deleteAnnouncement(id) {
    const result = await pool.query("DELETE FROM announcements WHERE id = $1", [id]);
    return result.rowCount > 0;
}
