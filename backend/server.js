import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import courseRoutes from "./src/routes/courseRoutes.js";
import announcementRoutes from "./src/routes/announcementRoutes.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import { UPLOADS_DIR } from "./src/config/uploads.js";

const app = express();
const PORT = 8000;

// Security headers (hides "X-Powered-By", stops other sites from framing us, ...)
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(logger);

// HEALTH CHECK
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "server is healthy"
    });
});

// UPLOADED FILES (profile pictures)
app.use("/uploads", express.static(UPLOADS_DIR, { maxAge: "7d", index: false }));

// AUTH ROUTES
app.use("/api/auth", authRoutes);

// USER ROUTES (CRUD, admin only)
app.use("/api/users", userRoutes);

// COURSE ROUTES (CRUD: anyone can read, teachers and admins can write)
app.use("/api/courses", courseRoutes);

// ANNOUNCEMENT ROUTES (CRUD: logged-in users read, teachers and admins write)
app.use("/api/announcements", announcementRoutes);

app.use(notFound);
app.use(errorHandler);

// START SERVER
async function start() {
    try {
        await initDb();
        app.listen(PORT, () => {
            console.log(`Server started on ${PORT}`);
        });
    } catch (error) {
        console.error("Could not start the server", error.message);
    }
}

start();
