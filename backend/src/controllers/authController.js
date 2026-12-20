import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
    validateRegister,
    validateLogin,
    validateProfilePicture,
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
} from "../models/userModel.js";

// POST /api/auth/register
export async function register(req, res) {
    const error = validateRegister(req.body);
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
    const user = await createUser(name, email, passwordHash, req.body.profilePicture);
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

// POST /api/auth/me  (protected)
export async function me(req, res) {
    const user = await findById(req.userId);
    if (!user) {
        throw new AppError("User no longer exists", 401);
    }
    res.json({ user });
}

// PUT /api/auth/me/picture  { "profilePicture": "data:image/png;base64,..." }  (protected)
// Students and instructors must keep a picture; admins may remove theirs (null)
export async function changeProfilePicture(req, res) {
    const current = await findById(req.userId);
    if (!current) {
        throw new AppError("User no longer exists", 401);
    }
    const picture = req.body?.profilePicture ?? null;
    const error = validateProfilePicture(picture, current.role);
    if (error) {
        throw new AppError(error, 400);
    }
    const user = await updateProfilePicture(current.id, picture || null);
    res.json({
        message: picture ? "Profile picture updated" : "Profile picture removed",
        user,
    });
}

// POST /api/auth/logout
export function logout(req, res) {
    res.clearCookie(COOKIE_NAME, clearCookieOptions);
    res.json({ message: "Logged out successfully" });
}
