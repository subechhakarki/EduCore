import { Router } from "express";
import {
    addCourse,
    editCourse,
    getCourse,
    getMyCourses,
    getPublishedCourses,
    removeCourse,
} from "../controllers/courseController.js";
import { authorize, optionalAuth, protect } from "../middleware/authMiddleware.js";
import { STAFF_ROLES } from "../constants/roles.js";

const router = Router();

// Only teachers (instructor) and admins can create, edit and delete.
// The controller also checks that a teacher owns the course.
const staffOnly = [protect, authorize(...STAFF_ROLES)];

router.get("/", getPublishedCourses);              // READ (public)
router.get("/mine", staffOnly, getMyCourses);      // READ (own courses)
router.get("/:id", optionalAuth, getCourse);       // READ (one course)
router.post("/", staffOnly, addCourse);            // CREATE
router.put("/:id", staffOnly, editCourse);         // UPDATE
router.delete("/:id", staffOnly, removeCourse);    // DELETE

export default router;
