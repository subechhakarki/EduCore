import { Router } from "express";
import {
    addUser,
    changeRole,
    getUsers,
} from "../controllers/userController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { uploadPicture } from "../middleware/upload.js";

const router = Router();

// Every route here needs a logged-in admin
router.use(protect, authorize("admin"));

router.get("/", getUsers);                        // READ (search, filter, pages)
router.post("/", uploadPicture, addUser);         // CREATE
router.patch("/:id/role", changeRole);            // UPDATE (role only)

export default router;
