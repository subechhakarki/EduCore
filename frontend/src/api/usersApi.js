import { apiRequest } from "./client";
import { toFormData } from "../utils/toFormData";

// Admin only. Matches backend/src/routes/userRoutes.js

// READ: one page of users, with { page, limit, total, totalPages }
export function getUsers({ search = "", role = "", page = 1, limit = 10 } = {}) {
  const params = new URLSearchParams({ page, limit });
  if (search) params.set("search", search);
  if (role) params.set("role", role);
  return apiRequest(`/users?${params}`);
}

// CREATE
export function createUser({ name, email, password, role, profilePicture }) {
  return apiRequest("/users", {
    method: "POST",
    body: toFormData({ name, email, password, role, profilePicture }),
  });
}

// UPDATE: leave out profilePicture to keep the old one
export function updateUser(id, { name, email, role, profilePicture }) {
  return apiRequest(`/users/${id}`, {
    method: "PUT",
    body: toFormData({ name, email, role, profilePicture }),
  });
}

// DELETE
export function deleteUser(id) {
  return apiRequest(`/users/${id}`, { method: "DELETE" });
}

export function updateUserRole(id, role) {
  return apiRequest(`/users/${id}/role`, { method: "PATCH", body: { role } });
}
