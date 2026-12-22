import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
    validateRegister,
    validateLogin,
    validateProfilePicture,
    validateProfileUpdate,
} from "../validators/authValidator.js";
import {
    signToken,
    COOKIE_NAME,
    cookieOptions,
    clearCookieOptions,
} from "../utils/token.js";
import {
    createUser,
    findByEmail,
    findById,
    updateProfilePicture,
    findPasswordHash,
    updateUser,
    deleteUser,
    countAdmins,
} from "../models/userModel.js";
import { ROLES } from "../constants/roles.js";
import { removePicture, savePicture } from "../utils/pictureFiles.js";

// Changing the email or password, or deleting the account, needs the current password
async function checkCurrentPassword(userId, password) {
    if (typeof password !== "string" || !password) {
        throw new AppError("Current password is required", 400);
    }
    const hash = await findPasswordHash(userId);
    if (!hash || !(await bcrypt.compare(password, hash))) {
        throw new AppError("Current password is incorrect", 403);
    }
}

// POST /api/auth/register  (form-data: name, email, password, profilePicture)
export async function register(req, res) {
    const error = validateRegister(req.body, req.file);
    if (error) {
        throw new AppError(error, 400);
    }
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const existing = await findByEmail(email);
    if (existing) {
        throw new AppError("Email already registered", 409);
    }
    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const profilePicture = await savePicture(req.file.buffer);
    const user = await createUser({ name, email, passwordHash, profilePicture });
    res.status(201).json({ message: "Registered successfully", user });
}

// POST /api/auth/login
export async function login(req, res) {
    const error = validateLogin(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const email = req.body.email.trim().toLowerCase();
    const user = await findByEmail(email);
    const passwordMatches = user
        ? await bcrypt.compare(req.body.password, user.password_hash)
        : false;
    if (!user || !passwordMatches) {
        throw new AppError("Invalid email or password", 401);
    }
    const token = signToken(user.id);
    res.cookie(COOKIE_NAME, token, cookieOptions);
    res.json({
        message: "Logged in successfully",
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            profile_picture: user.profile_picture,
            created_at: user.created_at,
        },
    });
}

// GET /api/auth/me  (protected)
export async function me(req, res) {
    const user = await findById(req.userId);
    if (!user) {
        throw new AppError("User no longer exists", 401);
    }
    res.json({ user });
}

// PUT /api/auth/me  { name, email, currentPassword?, newPassword? }  (protected)
// Your role can not be changed here, only an admin can do that
export async function updateMe(req, res) {
    const current = await findById(req.userId);
    if (!current) {
        throw new AppError("User no longer exists", 401);
    }
    const error = validateProfileUpdate(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const { currentPassword, newPassword } = req.body;
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const emailChanged = email !== current.email;

    if (emailChanged || newPassword !== undefined) {
        await checkCurrentPassword(current.id, currentPassword);
    }
    if (emailChanged && (await findByEmail(email))) {
        throw new AppError("Email already registered", 409);
    }
    const passwordHash = newPassword === undefined ? null : await bcrypt.hash(newPassword, 10);
    const user = await updateUser(current.id, { name, email, passwordHash });
    res.json({
        message: newPassword === undefined ? "Profile updated" : "Password changed",
        user,
    });
}

// DELETE /api/auth/me  { "currentPassword": "..." }  (protected)
export async function deleteMe(req, res) {
    const current = await findById(req.userId);
    if (!current) {
        throw new AppError("User no longer exists", 401);
    }
    await checkCurrentPassword(current.id, req.body?.currentPassword);
    if (current.role === ROLES.ADMIN && (await countAdmins()) === 1) {
        throw new AppError("You are the only admin. Make someone else an admin first", 409);
    }
    await deleteUser(current.id);
    await removePicture(current.profile_picture);
    res.clearCookie(COOKIE_NAME, clearCookieOptions);
    res.json({ message: "Your account was deleted" });
}

// PUT /api/auth/me/picture  (protected, form-data: profilePicture)
export async function changeProfilePicture(req, res) {
    const current = await findById(req.userId);
    if (!current) {
        throw new AppError("User no longer exists", 401);
    }
    if (!req.file) {
        throw new AppError("Choose a picture to upload", 400);
    }
    const error = validateProfilePicture(req.file, current.role);
    if (error) {
        throw new AppError(error, 400);
    }
    const user = await updateProfilePicture(current.id, await savePicture(req.file.buffer));
    await removePicture(current.profile_picture);
    res.json({ message: "Profile picture updated", user });
}

// DELETE /api/auth/me/picture  (protected)
// Students and instructors must keep a picture, so only admins can remove theirs
export async function deleteProfilePicture(req, res) {
    const current = await findById(req.userId);
    if (!current) {
        throw new AppError("User no longer exists", 401);
    }
    if (current.role !== ROLES.ADMIN) {
        throw new AppError("Students and teachers must have a profile picture", 403);
    }
    const user = await updateProfilePicture(current.id, null);
    await removePicture(current.profile_picture);
    res.json({ message: "Profile picture removed", user });
}

// POST /api/auth/logout
export function logout(req, res) {
    res.clearCookie(COOKIE_NAME, clearCookieOptions);
    res.json({ message: "Logged out successfully" });
}
