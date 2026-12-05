import pool from "../config/db.js";

// Run with: node src/scripts/showUsers.js
try {
    const result = await pool.query(
        "SELECT id, name, email, role, created_at FROM users ORDER BY id",
    );
    console.table(result.rows);
} finally {
    await pool.end();
}
