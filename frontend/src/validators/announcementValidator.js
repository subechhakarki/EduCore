// Same rules as backend/src/validators/announcementValidator.js
export function validateAnnouncement({ courseId, title, message }, { requireCourse = true } = {}) {
  const errors = {};
  const t = title.trim();
  const m = message.trim();

  if (requireCourse && !courseId) errors.courseId = "Choose a course";

  if (t.length < 3) errors.title = "Title must be at least 3 characters";
  else if (t.length > 150) errors.title = "Title must be at most 150 characters";

  if (m.length < 5) errors.message = "Message must be at least 5 characters";
  else if (m.length > 2000) errors.message = "Message must be at most 2000 characters";

  return errors;
}
