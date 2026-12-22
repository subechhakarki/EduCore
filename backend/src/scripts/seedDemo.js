import { readFile } from "node:fs/promises";
import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { initDb } from "../config/initDb.js";
import { savePicture } from "../utils/pictureFiles.js";

// Adds demo teachers, students, courses and announcements so the pages have
// something to show. Safe to run more than once.
// Run with: npm run seed
const demoUsers = [
    { name: "Anita Shrestha", email: "teacher@educore.test", password: "Teacher@123", role: "instructor", picture: "anita" },
    { name: "Rohan Mehta", email: "rohan@educore.test", password: "Teacher@123", role: "instructor", picture: "rohan" },
    { name: "Maya Gurung", email: "student@educore.test", password: "Student@123", role: "student", picture: "maya" },
    { name: "Bikash Tamang", email: "bikash@educore.test", password: "Student@123", role: "student", picture: "bikash" },
    { name: "Sita Rai", email: "sita@educore.test", password: "Student@123", role: "student", picture: "sita" },
    { name: "Prakash Thapa", email: "prakash@educore.test", password: "Student@123", role: "student", picture: "prakash" },
    { name: "Nisha Karki", email: "nisha@educore.test", password: "Student@123", role: "student", picture: "nisha" },
    { name: "Suman Lama", email: "suman@educore.test", password: "Student@123", role: "student", picture: "suman" },
    { name: "Aarati Poudel", email: "aarati@educore.test", password: "Student@123", role: "student", picture: "anita" },
    { name: "Dipesh Magar", email: "dipesh@educore.test", password: "Student@123", role: "student", picture: "bikash" },
    { name: "Kabita Adhikari", email: "kabita@educore.test", password: "Student@123", role: "student", picture: "sita" },
    { name: "Nabin Basnet", email: "nabin@educore.test", password: "Student@123", role: "student", picture: "prakash" },
];

const demoCourses = [
    {
        title: "HTML & CSS Basics",
        description: "Build your first web pages with semantic HTML and style them with modern CSS, including Flexbox and Grid.",
        teacher: "teacher@educore.test",
        category: "Programming",
        level: "Beginner",
        totalSeats: 30,
        status: "published",
    },
    {
        title: "JavaScript Fundamentals",
        description: "Variables, functions, arrays, objects and the DOM. Learn to make web pages interactive step by step.",
        teacher: "teacher@educore.test",
        category: "Programming",
        level: "Intermediate",
        totalSeats: 30,
        status: "published",
    },
    {
        title: "Node.js & Express APIs",
        description: "Create REST APIs with Express, connect them to PostgreSQL and protect routes with JWT login.",
        teacher: "teacher@educore.test",
        category: "Programming",
        level: "Advanced",
        totalSeats: 30,
        status: "draft",
    },
    {
        title: "UI Design Principles",
        description: "Spacing, type, colour and contrast. Redesign one screen a week and learn how to explain your choices.",
        teacher: "rohan@educore.test",
        category: "Design",
        level: "Beginner",
        totalSeats: 25,
        status: "published",
    },
    {
        title: "Business Analytics Fundamentals",
        description: "Turn a spreadsheet into an answer. Clean data, pick the right chart and present what it means.",
        teacher: "rohan@educore.test",
        category: "Business",
        level: "Beginner",
        totalSeats: 40,
        status: "published",
    },
];

const pictureOf = (name) => readFile(new URL(`./demo-pictures/${name}.png`, import.meta.url));

async function upsertUser({ name, email, password, role, picture }) {
    const existing = await pool.query(
        "SELECT id, profile_picture FROM users WHERE email = $1",
        [email],
    );
    if (existing.rowCount) {
        const { id, profile_picture: current } = existing.rows[0];
        // Demo users from an older seed have no picture yet
        if (!current) {
            await pool.query("UPDATE users SET profile_picture = $1 WHERE id = $2", [
                await savePicture(await pictureOf(picture)),
                id,
            ]);
        }
        return id;
    }
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
        `INSERT INTO users (name, email, password_hash, role, profile_picture)
VALUES ($1, $2, $3, $4, $5) RETURNING id`,
        [name, email, hash, role, await savePicture(await pictureOf(picture))],
    );
    return result.rows[0].id;
}

try {
    await initDb();
    const userIds = {};
    for (const user of demoUsers) {
        userIds[user.email] = await upsertUser(user);
    }
    const teacherId = userIds["teacher@educore.test"];

    const courseIds = [];
    for (const c of demoCourses) {
        const instructorId = userIds[c.teacher];
        const found = await pool.query(
            "SELECT id FROM courses WHERE title = $1 AND instructor_id = $2",
            [c.title, instructorId],
        );
        if (found.rowCount) {
            courseIds.push(found.rows[0].id);
            continue;
        }
        const result = await pool.query(
            `INSERT INTO courses (title, description, category, level, total_seats, status, instructor_id)
VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
            [c.title, c.description, c.category, c.level, c.totalSeats, c.status, instructorId],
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
