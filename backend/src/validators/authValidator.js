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

export function validateRegister(body) {
    const { name, email, password } = body ?? {};
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return "Name, email and password are required";
    }
    return validateName(name) ?? validateEmail(email) ?? validatePassword(password);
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
