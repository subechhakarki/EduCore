import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";
import { canManage } from "../utils/permissions.js";
import { validateAnnouncement } from "../validators/announcementValidator.js";
import { findCourseById } from "../models/courseModel.js";
import {
    createAnnouncement,
    deleteAnnouncement,
    findAnnouncementById,
    listAnnouncementsFor,
    updateAnnouncement,
} from "../models/announcementModel.js";

// Loads an announcement and checks the user may change it:
// its author, the course's teacher, or an admin
async function findAnnouncementToManage(req) {
    const id = parseId(req.params.id, "announcement id");
    const announcement = await findAnnouncementById(id);
    if (!announcement) {
        throw new AppError("Announcement not found", 404);
    }
    const allowed =
        canManage(req.user, announcement.author_id) ||
        req.user.id === announcement.instructor_id;
    if (!allowed) {
        throw new AppError("You can only manage announcements on your own courses", 403);
    }
    return announcement;
}

// GET /api/announcements?courseId=3  (any logged-in user, filtered by role)
export async function getAnnouncements(req, res) {
    const courseId = req.query.courseId ? parseId(req.query.courseId, "course id") : null;
    const announcements = await listAnnouncementsFor(req.user, { courseId });
    res.json({ announcements });
}

// POST /api/announcements  (teacher on their own course, or admin)
export async function addAnnouncement(req, res) {
    const { error, data } = validateAnnouncement(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const course = await findCourseById(data.courseId);
    if (!course) {
        throw new AppError("Course not found", 404);
    }
    if (!canManage(req.user, course.instructor_id)) {
        throw new AppError("You can only post announcements on your own courses", 403);
    }
    const announcement = await createAnnouncement(req.user.id, data);
    res.status(201).json({ message: "Announcement posted", announcement });
}

// PUT /api/announcements/:id  (author, course teacher or admin)
export async function editAnnouncement(req, res) {
    const existing = await findAnnouncementToManage(req);
    const { error, data } = validateAnnouncement(req.body, { requireCourse: false });
    if (error) {
        throw new AppError(error, 400);
    }
    const announcement = await updateAnnouncement(existing.id, data);
    res.json({ message: "Announcement updated", announcement });
}

// DELETE /api/announcements/:id  (author, course teacher or admin)
export async function removeAnnouncement(req, res) {
    const announcement = await findAnnouncementToManage(req);
    await deleteAnnouncement(announcement.id);
    res.json({ message: "Announcement deleted" });
}
