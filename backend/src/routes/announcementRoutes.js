import { Router } from "express";
import {
    addAnnouncement,
    editAnnouncement,
    getAnnouncements,
    removeAnnouncement,
} from "../controllers/announcementController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";
import { ALL_ROLES, STAFF_ROLES } from "../constants/roles.js";

const router = Router();

// Students can only read. Teachers and admins can also write.
const anyUser = [protect, authorize(...ALL_ROLES)];
const staffOnly = [protect, authorize(...STAFF_ROLES)];

router.get("/", anyUser, getAnnouncements);            // READ
router.post("/", staffOnly, addAnnouncement);          // CREATE
router.put("/:id", staffOnly, editAnnouncement);       // UPDATE
router.delete("/:id", staffOnly, removeAnnouncement);  // DELETE

export default router;
