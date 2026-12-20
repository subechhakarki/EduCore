import { Router } from "express";
import {
    register,
    login,
    logout,
    me,
    updateMe,
    deleteMe,
    changeProfilePicture,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Your own account (any logged-in user)
router.get("/me", protect, me);
router.post("/me", protect, me); // old version of GET /me, kept for older Postman requests
router.put("/me", protect, updateMe);
router.delete("/me", protect, deleteMe);
router.put("/me/picture", protect, changeProfilePicture);

export default router;
