import { Router } from "express";
import {
    register,
    login,
    logout,
    me,
    updateMe,
    deleteMe,
    changeProfilePicture,
    deleteProfilePicture,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { loginLimiter } from "../middleware/rateLimiter.js";
import { uploadPicture } from "../middleware/upload.js";

const router = Router();

router.post("/register", uploadPicture, register);
router.post("/login", loginLimiter, login);
router.post("/logout", logout);

// Your own account (any logged-in user)
router.get("/me", protect, me);
router.post("/me", protect, me); // old version of GET /me, kept for older Postman requests
router.put("/me", protect, updateMe);
router.delete("/me", protect, deleteMe);
router.put("/me/picture", protect, uploadPicture, changeProfilePicture);
router.delete("/me/picture", protect, deleteProfilePicture);

export default router;
