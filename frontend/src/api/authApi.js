import { apiRequest } from "./client";
import { toFormData } from "../utils/toFormData";

// Matches backend/src/routes/authRoutes.js

// profilePicture is the picked file
export function registerUser({ name, email, password, profilePicture }) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: toFormData({ name, email, password, profilePicture }),
  });
}

export function updateProfilePicture(profilePicture) {
  return apiRequest("/auth/me/picture", {
    method: "PUT",
    body: toFormData({ profilePicture }),
  });
}

// Admins only, everyone else must keep a picture
export function removeProfilePicture() {
  return apiRequest("/auth/me/picture", { method: "DELETE" });
}

export function loginUser({ email, password }) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function getCurrentUser() {
  return apiRequest("/auth/me");
}

// currentPassword is needed to change the email or password.
// Leave out newPassword to keep the old one.
export function updateProfile({ name, email, currentPassword, newPassword }) {
  return apiRequest("/auth/me", {
    method: "PUT",
    body: { name, email, currentPassword, newPassword },
  });
}

export function deleteAccount(currentPassword) {
  return apiRequest("/auth/me", { method: "DELETE", body: { currentPassword } });
}

export function logoutUser() {
  return apiRequest("/auth/logout", { method: "POST" });
}
