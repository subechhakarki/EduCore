import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable, seedDefaultAdmin } from "../models/userModel.js";

export async function initDb() {
    await ensureDatabase();
    await testConnection();
    await createUsersTable();
    await seedDefaultAdmin();
}
