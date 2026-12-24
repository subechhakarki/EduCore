import { clean, emailError, nameError, passwordError, profilePictureError } from "./authValidator";

// Manage users: the form to add or edit a user. Same rules as
// backend/src/validators/userValidator.js
export function validateUser(values, { isNew, hasPicture }) {
  const { name, email, password, role, profilePicture } = values;
  return clean({
    name: nameError(name),
    email: emailError(email),
    password: isNew ? passwordError(password) : null,
    // The old picture stays when no new one is picked
    profilePicture:
      hasPicture && !profilePicture ? null : profilePictureError(profilePicture, role),
  });
}
