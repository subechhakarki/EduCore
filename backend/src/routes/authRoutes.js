import { Router } from "express";
import {
    register,
    login,
    logout,
    me,
    changeProfilePicture,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Your own account (any logged-in user)
router.post("/me", protect, me);
router.put("/me/picture", protect, changeProfilePicture);

export default router;
