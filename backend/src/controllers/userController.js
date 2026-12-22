import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
    createUser,
    findByEmail,
    listUsers,
    updateRole,
} from "../models/userModel.js";
import { ALL_ROLES as ROLES } from "../constants/roles.js";
import { parseId } from "../utils/parseId.js";
import { savePicture } from "../utils/pictureFiles.js";
import { readUserQuery, validateNewUser } from "../validators/userValidator.js";

// GET /api/users?search=maya&role=student&page=1&limit=10  (admin only)
export async function getUsers(req, res) {
    const { search, role, page, limit } = readUserQuery(req.query);
    const { users, total } = await listUsers({ search, role, page, limit });
    res.json({
        users,
        pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    });
}

// POST /api/users  (admin only, form-data: name, email, password, role, profilePicture)
export async function addUser(req, res) {
    const error = validateNewUser(req.body, req.file);
    if (error) {
        throw new AppError(error, 400);
    }
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    if (await findByEmail(email)) {
        throw new AppError("Email already registered", 409);
    }
    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const profilePicture = req.file ? await savePicture(req.file.buffer) : null;
    const user = await createUser({ name, email, passwordHash, role: req.body.role, profilePicture });
    res.status(201).json({ message: `${user.name} was added`, user });
}

// PATCH /api/users/:id/role  { "role": "instructor" }  (admin only)
export async function changeRole(req, res) {
    const id = parseId(req.params.id, "user id");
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
