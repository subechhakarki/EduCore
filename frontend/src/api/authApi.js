import { apiRequest } from "./client";

// Matches backend/src/routes/authRoutes.js
export function registerUser({ name, email, password }) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: { name, email, password },
  });
}

export function loginUser({ email, password }) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function getCurrentUser() {
  return apiRequest("/auth/me", { method: "POST" });
}

export function logoutUser() {
  return apiRequest("/auth/logout", { method: "POST" });
}
