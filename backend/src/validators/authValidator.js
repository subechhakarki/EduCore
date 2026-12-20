// Register and login rules. The frontend uses the same rules in
// frontend/src/utils/validators.js so the user sees errors before sending.
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z][A-Za-z .'-]*$/;

export function validateName(name) {
    const value = name.trim();
    if (value.length < 2) return "Name must be at least 2 characters";
    if (value.length > 100) return "Name must be at most 100 characters";
    if (!NAME_REGEX.test(value)) {
        return "Name can only contain letters, spaces, dots, apostrophes and hyphens";
    }
    return null;
}

export function validateEmail(email) {
    const value = email.trim();
    if (!value) return "Email is required";
    if (value.length > 150) return "Email must be at most 150 characters";
    if (!EMAIL_REGEX.test(value)) return "Email is not valid";
    return null;
}

export function validatePassword(password) {
    if (password.length < 8) return "Password must be at least 8 characters";
    if (password.length > 72) return "Password must be at most 72 characters";
    if (!/[A-Za-z]/.test(password)) return "Password must contain a letter";
    if (!/[0-9]/.test(password)) return "Password must contain a number";
    if (!/[^A-Za-z0-9]/.test(password)) return "Password must contain a symbol";
    return null;
}

// Profile pictures come as a data URL: data:image/png;base64,....
// Students and instructors must have one, admins can leave it empty.
const PICTURE_REGEX = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/;
export const MAX_PICTURE_BYTES = 1024 * 1024; // 1 MB

export function validateProfilePicture(picture, role) {
    if (picture === undefined || picture === null || picture === "") {
        return role === "admin" ? null : "Profile picture is required";
    }
    if (typeof picture !== "string") return "Profile picture is not valid";
    const match = PICTURE_REGEX.exec(picture);
    if (!match) return "Profile picture must be a PNG, JPG or WEBP image";
    const base64 = match[2];
    const bytes = Math.floor((base64.length * 3) / 4) - (base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0);
    if (bytes > MAX_PICTURE_BYTES) return "Profile picture must be 1 MB or smaller";
    return null;
}

// Everyone who registers starts as a student, so the picture is required here
export function validateRegister(body) {
    const { name, email, password, profilePicture } = body ?? {};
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
        validateProfilePicture(profilePicture, "student")
    );
}

// PUT /api/auth/me. newPassword is optional: leave it out to keep the old one.
// The controller checks that currentPassword is the right one.
export function validateProfileUpdate(body) {
    const { name, email, currentPassword, newPassword } = body ?? {};
    if (typeof name !== "string" || typeof email !== "string") {
        return "Name and email are required";
    }
    if (currentPassword !== undefined && typeof currentPassword !== "string") {
        return "Current password is not valid";
    }
    if (newPassword !== undefined && typeof newPassword !== "string") {
        return "New password is not valid";
    }
    return (
        validateName(name) ??
        validateEmail(email) ??
        (newPassword === undefined ? null : validatePassword(newPassword))
    );
}

export function validateLogin(body) {
    const { email, password } = body ?? {};
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        return "Email and password are required";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
        return "Email is not valid";
    }
    return null;
}
