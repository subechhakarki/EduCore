// Same rules as backend/src/validators/authValidator.js, so the user sees
// mistakes before the form is sent. The backend checks them again.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z][A-Za-z .'-]*$/;

// Shown as a live checklist under the password field on the register page
export const PASSWORD_RULES = [
  { label: "8 to 72 characters", test: (p) => p.length >= 8 && p.length <= 72 },
  { label: "A letter", test: (p) => /[A-Za-z]/.test(p) },
  { label: "A number", test: (p) => /[0-9]/.test(p) },
  { label: "A symbol, like ! @ # $", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

export function emailError(email) {
  const value = email.trim();
  if (!value) return "Email is required";
  if (value.length > 150) return "Email must be at most 150 characters";
  if (!EMAIL_REGEX.test(value)) return "Enter a valid email address";
  return null;
}

export function nameError(name) {
  const value = name.trim();
  if (!value) return "Full name is required";
  if (value.length < 2) return "Name must be at least 2 characters";
  if (value.length > 100) return "Name must be at most 100 characters";
  if (!NAME_REGEX.test(value)) {
    return "Use letters only (spaces, dots, apostrophes and hyphens are fine)";
  }
  return null;
}

export function passwordError(password) {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (password.length > 72) return "Password must be at most 72 characters";
  if (!/[A-Za-z]/.test(password)) return "Password must contain a letter";
  if (!/[0-9]/.test(password)) return "Password must contain a number";
  if (!/[^A-Za-z0-9]/.test(password)) return "Password must contain a symbol";
  return null;
}

// Profile pictures: required for students and instructors, optional for admins.
// The backend checks the same types and size again.
export const PICTURE_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const PICTURE_ACCEPT = PICTURE_TYPES.join(",");
export const MAX_PICTURE_BYTES = 1024 * 1024; // 1 MB

export function profilePictureError(file, role = "student") {
  if (!file) return role === "admin" ? null : "Profile picture is required";
  if (!PICTURE_TYPES.includes(file.type)) return "Choose a PNG, JPG or WEBP image";
  if (file.size > MAX_PICTURE_BYTES) return "Picture must be 1 MB or smaller";
  return null;
}

// Removes the keys that have no error
export function clean(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => value));
}

export function validateLogin({ email, password }) {
  return clean({
    email: emailError(email),
    password: password ? null : "Password is required",
  });
}

// My profile: name and email. A new email also needs the current password.
export function validateDetails({ name, email, currentPassword }, emailChanged) {
  return clean({
    name: nameError(name),
    email: emailError(email),
    currentPassword:
      emailChanged && !currentPassword ? "Enter your current password to change your email" : null,
  });
}

// My profile: change password
export function validatePasswordChange({ currentPassword, newPassword, confirmPassword }) {
  return clean({
    currentPassword: currentPassword ? null : "Current password is required",
    newPassword:
      passwordError(newPassword) ??
      (newPassword === currentPassword ? "Choose a password you are not using now" : null),
    confirmPassword: !confirmPassword
      ? "Please confirm your new password"
      : confirmPassword !== newPassword
        ? "Passwords do not match"
        : null,
  });
}

// New accounts are always students, so the picture is required here
export function validateRegister({ name, email, password, confirmPassword, agreeTerms, profilePicture }) {
  return clean({
    profilePicture: profilePictureError(profilePicture, "student"),
    name: nameError(name),
    email: emailError(email),
    password: passwordError(password),
    confirmPassword: !confirmPassword
      ? "Please confirm your password"
      : confirmPassword !== password
        ? "Passwords do not match"
        : null,
    agreeTerms: agreeTerms ? null : "You must agree to the Terms and Conditions",
  });
}
