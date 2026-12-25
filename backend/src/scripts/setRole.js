import pool from "../config/db.js";
import { ALL_ROLES as ROLES } from "../constants/roles.js";

// Changes a user's role so you can test the teacher and admin dashboards.
// Run with: node src/scripts/setRole.js <email> <admin|instructor|student>
const [email, role] = process.argv.slice(2);

if (!email || !ROLES.includes(role)) {
    console.log("Usage: node src/scripts/setRole.js <email> <admin|instructor|student>");
    process.exit(1);
}

try {
    const result = await pool.query(
        "UPDATE users SET role = $1 WHERE email = $2 RETURNING id, name, email, role",
        [role, email.trim().toLowerCase()],
    );
    if (result.rowCount === 0) {
        console.log(`No user found with email ${email}`);
    } else {
        console.table(result.rows);
    }
} finally {
    await pool.end();
}
