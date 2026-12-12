import { AppError } from "../utils/AppError.js";
import { listUsers, updateRole } from "../models/userModel.js";

const ROLES = ["admin", "instructor", "student"];

// GET /api/users?search=maya&role=student  (admin only)
export async function getUsers(req, res) {
    const search = typeof req.query.search === "string"
        ? req.query.search.trim().slice(0, 100)
        : "";
    const role = ROLES.includes(req.query.role) ? req.query.role : null;
    const users = await listUsers({ search, role });
    res.json({ users });
}

// PATCH /api/users/:id/role  { "role": "instructor" }  (admin only)
export async function changeRole(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        throw new AppError("Invalid user id", 400);
    }
    const role = req.body?.role;
    if (!ROLES.includes(role)) {
        throw new AppError("Role must be admin, instructor or student", 400);
    }
    if (id === req.user.id) {
        throw new AppError("You cannot change your own role", 400);
    }
    const user = await updateRole(id, role);
    if (!user) {
        throw new AppError("User not found", 404);
    }
    res.json({ message: `Role changed to ${role}`, user });
}
