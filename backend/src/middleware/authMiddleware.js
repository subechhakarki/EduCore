import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

// Only lets logged-in users through. Reads the JWT from the login cookie
// and puts the user's id on req.userId.
export function protect(req, res, next) {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
        throw new AppError("Not logged in", 401);
    }

    let decoded;
    try {
        decoded = verifyToken(token);
    } catch {
        throw new AppError("Invalid or expired token", 401);
    }

    req.userId = decoded.id;
    next();
}

// For public routes that show more to some users (for example a draft course
// to its own teacher). Never blocks: sets req.user when the cookie is valid.
export async function optionalAuth(req, res, next) {
    const token = req.cookies?.[COOKIE_NAME];
    if (token) {
        try {
            const decoded = verifyToken(token);
            req.user = await findById(decoded.id);
        } catch {
            req.user = undefined;
        }
    }
    next();
}

// Use after protect: only lets users with one of the given roles through.
// Loads the user fresh from the database so role changes apply straight away.
// Example: router.use(protect, authorize("admin"));
export function authorize(...roles) {
    return async (req, res, next) => {
        const user = await findById(req.userId);
        if (!user) {
            throw new AppError("User no longer exists", 401);
        }
        if (!roles.includes(user.role)) {
            throw new AppError("You do not have permission to do this", 403);
        }
        req.user = user;
        next();
    };
}
