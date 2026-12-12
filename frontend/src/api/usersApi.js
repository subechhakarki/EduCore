import { apiRequest } from "./client";

// Admin only. Matches backend/src/routes/userRoutes.js
export function getUsers({ search = "", role = "" } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (role) params.set("role", role);
  const query = params.toString();
  return apiRequest(`/users${query ? `?${query}` : ""}`);
}

export function updateUserRole(id, role) {
  return apiRequest(`/users/${id}/role`, { method: "PATCH", body: { role } });
}
