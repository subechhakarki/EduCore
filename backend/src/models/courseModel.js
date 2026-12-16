import pool from "../config/db.js";

export async function createCoursesTable() {
    await pool.query(`
CREATE TABLE IF NOT EXISTS courses (
id SERIAL PRIMARY KEY,
title VARCHAR(150) NOT NULL,
description TEXT NOT NULL,
category VARCHAR(50) NOT NULL
CHECK (category IN ('Programming', 'Design', 'Business')),
level VARCHAR(20) NOT NULL DEFAULT 'Beginner'
CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
total_seats INTEGER NOT NULL DEFAULT 30 CHECK (total_seats BETWEEN 1 AND 500),
status VARCHAR(20) NOT NULL DEFAULT 'draft'
CHECK (status IN ('draft', 'published')),
instructor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
updated_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

// Every course query also returns the instructor's name
// and how many announcements the course has
const SELECT_COURSE = `
SELECT c.id, c.title, c.description, c.category, c.level, c.total_seats,
c.status, c.instructor_id, u.name AS instructor_name,
c.created_at, c.updated_at,
(SELECT COUNT(*)::int FROM announcements a WHERE a.course_id = c.id) AS announcement_count
FROM courses c
JOIN users u ON u.id = c.instructor_id`;

// CREATE
export async function createCourse(instructorId, course) {
    const result = await pool.query(
        `INSERT INTO courses (title, description, category, level, total_seats, status, instructor_id)
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING id`,
        [
            course.title,
            course.description,
            course.category,
            course.level,
            course.totalSeats,
            course.status,
            instructorId,
        ],
    );
    return findCourseById(result.rows[0].id);
}

// READ: published courses for the public catalogue
export async function listPublishedCourses({ search, category } = {}) {
    const conditions = ["c.status = 'published'"];
    const values = [];
    if (search) {
        values.push(`%${search}%`);
        const n = values.length;
        conditions.push(`(c.title ILIKE $${n} OR c.description ILIKE $${n} OR u.name ILIKE $${n})`);
    }
    if (category) {
        values.push(category);
        conditions.push(`c.category = $${values.length}`);
    }
    const result = await pool.query(
        `${SELECT_COURSE} WHERE ${conditions.join(" AND ")} ORDER BY c.created_at DESC, c.id DESC`,
        values,
    );
    return result.rows;
}

// READ: courses a teacher manages (drafts too).
// instructorId = null returns every course (used for admins).
export async function listManagedCourses(instructorId) {
    const result = instructorId
        ? await pool.query(
            `${SELECT_COURSE} WHERE c.instructor_id = $1 ORDER BY c.created_at DESC, c.id DESC`,
            [instructorId],
        )
        : await pool.query(`${SELECT_COURSE} ORDER BY c.created_at DESC, c.id DESC`);
    return result.rows;
}

// READ: one course
export async function findCourseById(id) {
    const result = await pool.query(`${SELECT_COURSE} WHERE c.id = $1`, [id]);
    return result.rows[0];
}

// UPDATE
export async function updateCourse(id, course) {
    const result = await pool.query(
        `UPDATE courses
SET title = $1, description = $2, category = $3, level = $4,
total_seats = $5, status = $6, updated_at = NOW()
WHERE id = $7
RETURNING id`,
        [
            course.title,
            course.description,
            course.category,
            course.level,
            course.totalSeats,
            course.status,
            id,
        ],
    );
    return result.rowCount ? findCourseById(id) : null;
}

// DELETE (the course's announcements are removed too: ON DELETE CASCADE)
export async function deleteCourse(id) {
    const result = await pool.query("DELETE FROM courses WHERE id = $1", [id]);
    return result.rowCount > 0;
}
