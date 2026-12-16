import { apiRequest } from "./client";

// Matches backend/src/routes/courseRoutes.js

// READ: published courses (public)
export function getCourses({ search = "", category = "" } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);
  const query = params.toString();
  return apiRequest(`/courses${query ? `?${query}` : ""}`);
}

// READ: teacher's own courses, or every course for an admin
export function getMyCourses() {
  return apiRequest("/courses/mine");
}

// READ: one course
export function getCourse(id) {
  return apiRequest(`/courses/${id}`);
}

// CREATE
export function createCourse(course) {
  return apiRequest("/courses", { method: "POST", body: course });
}

// UPDATE
export function updateCourse(id, course) {
  return apiRequest(`/courses/${id}`, { method: "PUT", body: course });
}

// DELETE
export function deleteCourse(id) {
  return apiRequest(`/courses/${id}`, { method: "DELETE" });
}
