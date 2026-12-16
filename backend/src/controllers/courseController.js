import { AppError } from "../utils/AppError.js";
import { parseId } from "../utils/parseId.js";
import { canManage } from "../utils/permissions.js";
import { validateCourse } from "../validators/courseValidator.js";
import { CATEGORIES } from "../constants/courseOptions.js";
import { ROLES } from "../constants/roles.js";
import {
    createCourse,
    deleteCourse,
    findCourseById,
    listManagedCourses,
    listPublishedCourses,
    updateCourse,
} from "../models/courseModel.js";

// Loads a course and checks the logged-in teacher owns it (admins skip the check)
async function findCourseToManage(req) {
    const id = parseId(req.params.id, "course id");
    const course = await findCourseById(id);
    if (!course) {
        throw new AppError("Course not found", 404);
    }
    if (!canManage(req.user, course.instructor_id)) {
        throw new AppError("You can only manage your own courses", 403);
    }
    return course;
}

// GET /api/courses?search=js&category=Programming  (public)
export async function getPublishedCourses(req, res) {
    const search = typeof req.query.search === "string"
        ? req.query.search.trim().slice(0, 100)
        : "";
    const category = CATEGORIES.includes(req.query.category) ? req.query.category : null;
    const courses = await listPublishedCourses({ search, category });
    res.json({ courses });
}

// GET /api/courses/mine  (teacher: own courses, admin: every course)
export async function getMyCourses(req, res) {
    const instructorId = req.user.role === ROLES.ADMIN ? null : req.user.id;
    const courses = await listManagedCourses(instructorId);
    res.json({ courses });
}

// GET /api/courses/:id  (public; drafts only for their teacher or an admin)
export async function getCourse(req, res) {
    const id = parseId(req.params.id, "course id");
    const course = await findCourseById(id);
    const canSeeDraft = req.user && canManage(req.user, course?.instructor_id);
    if (!course || (course.status !== "published" && !canSeeDraft)) {
        throw new AppError("Course not found", 404);
    }
    res.json({ course });
}

// POST /api/courses  (teacher or admin)
export async function addCourse(req, res) {
    const { error, data } = validateCourse(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const course = await createCourse(req.user.id, data);
    res.status(201).json({ message: "Course created", course });
}

// PUT /api/courses/:id  (the course's teacher or an admin)
export async function editCourse(req, res) {
    const existing = await findCourseToManage(req);
    const { error, data } = validateCourse(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const course = await updateCourse(existing.id, data);
    res.json({ message: "Course updated", course });
}

// DELETE /api/courses/:id  (the course's teacher or an admin)
export async function removeCourse(req, res) {
    const course = await findCourseToManage(req);
    await deleteCourse(course.id);
    res.json({ message: `"${course.title}" was deleted` });
}
