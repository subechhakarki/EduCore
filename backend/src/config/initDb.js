import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable, movePicturesToFiles, seedDefaultAdmin } from "../models/userModel.js";
import { createCoursesTable } from "../models/courseModel.js";
import { createAnnouncementsTable } from "../models/announcementModel.js";

// Order matters: courses point to users, and announcements point to courses
export async function initDb() {
    await ensureDatabase();
    await testConnection();
    await createUsersTable();
    await createCoursesTable();
    await createAnnouncementsTable();
    await movePicturesToFiles();
    await seedDefaultAdmin();
}
