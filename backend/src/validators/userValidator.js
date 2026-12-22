import { ALL_ROLES } from "../constants/roles.js";
import {
    validateEmail,
    validateName,
    validatePassword,
    validateProfilePicture,
} from "./authValidator.js";

const ROLE_ERROR = "Role must be admin, instructor or student";
const PAGE_SIZES = { default: 10, max: 50 };

// GET /api/users?search=maya&role=student&page=2&limit=10
export function readUserQuery(query) {
    const page = Number(query.page);
    const limit = Number(query.limit);
    return {
        search: typeof query.search === "string" ? query.search.trim().slice(0, 100) : "",
        role: ALL_ROLES.includes(query.role) ? query.role : null,
        page: Number.isInteger(page) && page > 0 && page <= 100000 ? page : 1,
        limit: Number.isInteger(limit) && limit > 0
            ? Math.min(limit, PAGE_SIZES.max)
            : PAGE_SIZES.default,
    };
}

// POST /api/users: an admin adds a user and picks the role
export function validateNewUser(body, file) {
    const { name, email, password, role } = body ?? {};
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return "Name, email and password are required";
    }
    return (
        validateName(name) ??
        validateEmail(email) ??
        validatePassword(password) ??
        (ALL_ROLES.includes(role) ? null : ROLE_ERROR) ??
        validateProfilePicture(file, role)
    );
}

// PUT /api/users/:id. The picture is only needed when the user has none yet.
export function validateUserUpdate(body, file, hasPicture) {
    const { name, email, role } = body ?? {};
    if (typeof name !== "string" || typeof email !== "string") {
        return "Name and email are required";
    }
    return (
        validateName(name) ??
        validateEmail(email) ??
        (ALL_ROLES.includes(role) ? null : ROLE_ERROR) ??
        (hasPicture && !file ? null : validateProfilePicture(file, role))
    );
}
