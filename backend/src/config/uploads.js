import path from "node:path";
import { fileURLToPath } from "node:url";

// Uploaded files live in backend/uploads/ (kept out of git) and are
// served from /uploads. The database only stores the public path,
// for example /uploads/profile-pictures/3f2a....jpg
export const UPLOADS_DIR = fileURLToPath(new URL("../../uploads", import.meta.url));
export const PICTURES_DIR = path.join(UPLOADS_DIR, "profile-pictures");
export const PICTURES_URL = "/uploads/profile-pictures";
