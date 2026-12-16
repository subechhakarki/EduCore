import { apiRequest } from "./client";

// Matches backend/src/routes/announcementRoutes.js

// READ: the backend decides what each role can see
export function getAnnouncements({ courseId } = {}) {
  return apiRequest(`/announcements${courseId ? `?courseId=${courseId}` : ""}`);
}

// CREATE
export function createAnnouncement({ courseId, title, message }) {
  return apiRequest("/announcements", {
    method: "POST",
    body: { courseId: Number(courseId), title, message },
  });
}

// UPDATE
export function updateAnnouncement(id, { title, message }) {
  return apiRequest(`/announcements/${id}`, { method: "PUT", body: { title, message } });
}

// DELETE
export function deleteAnnouncement(id) {
  return apiRequest(`/announcements/${id}`, { method: "DELETE" });
}
