import { Router } from "express";
import { getUsers, changeRole } from "../controllers/userController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = Router();

// Every route here needs a logged-in admin
router.use(protect, authorize("admin"));

router.get("/", getUsers);
router.patch("/:id/role", changeRole);

export default router;
