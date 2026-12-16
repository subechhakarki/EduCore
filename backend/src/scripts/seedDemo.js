import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { initDb } from "../config/initDb.js";

// Adds a demo teacher, a demo student, three courses and two announcements
// so the new pages have something to show. Safe to run more than once.
// Run with: npm run seed
const demoUsers = [
    { name: "Anita Shrestha", email: "teacher@educore.test", password: "Teacher@123", role: "instructor" },
    { name: "Maya Gurung", email: "student@educore.test", password: "Student@123", role: "student" },
];

const demoCourses = [
    {
        title: "HTML & CSS Basics",
        description: "Build your first web pages with semantic HTML and style them with modern CSS, including Flexbox and Grid.",
        category: "Programming",
        level: "Beginner",
        totalSeats: 30,
        status: "published",
    },
    {
        title: "JavaScript Fundamentals",
        description: "Variables, functions, arrays, objects and the DOM. Learn to make web pages interactive step by step.",
        category: "Programming",
        level: "Intermediate",
        totalSeats: 30,
        status: "published",
    },
    {
        title: "Node.js & Express APIs",
        description: "Create REST APIs with Express, connect them to PostgreSQL and protect routes with JWT login.",
        category: "Programming",
        level: "Advanced",
        totalSeats: 30,
        status: "draft",
    },
];

async function upsertUser({ name, email, password, role }) {
    const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
    if (existing.rowCount) return existing.rows[0].id;
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
        "INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id",
        [name, email, hash, role],
    );
    return result.rows[0].id;
}

try {
    await initDb();
    const [teacherId] = await Promise.all(demoUsers.map(upsertUser));

    const courseIds = [];
    for (const c of demoCourses) {
        const found = await pool.query(
            "SELECT id FROM courses WHERE title = $1 AND instructor_id = $2",
            [c.title, teacherId],
        );
        if (found.rowCount) {
            courseIds.push(found.rows[0].id);
            continue;
        }
        const result = await pool.query(
            `INSERT INTO courses (title, description, category, level, total_seats, status, instructor_id)
VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
            [c.title, c.description, c.category, c.level, c.totalSeats, c.status, teacherId],
        );
        courseIds.push(result.rows[0].id);
    }

    const hasAnnouncements = await pool.query(
        "SELECT 1 FROM announcements WHERE author_id = $1 LIMIT 1",
        [teacherId],
    );
    if (!hasAnnouncements.rowCount) {
        await pool.query(
            `INSERT INTO announcements (course_id, author_id, title, message) VALUES
($1, $3, 'Welcome to HTML & CSS Basics', 'Start with Module 1 this week. The first quiz opens on Friday.'),
($2, $3, 'Live session on Thursday', 'We will go through arrays and loops together at 6 pm. Bring your questions.')`,
            [courseIds[0], courseIds[1], teacherId],
        );
    }

    console.log("Demo data ready:");
    console.table(demoUsers.map(({ email, password, role }) => ({ email, password, role })));
} catch (error) {
    console.error("Could not seed demo data:", error.message);
    process.exitCode = 1;
} finally {
    await pool.end();
}
