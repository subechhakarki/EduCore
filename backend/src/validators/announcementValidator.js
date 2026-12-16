// Checks the body of POST /api/announcements and PUT /api/announcements/:id.
// courseId is only needed when creating.
export function validateAnnouncement(body, { requireCourse = true } = {}) {
    const { courseId, title, message } = body ?? {};

    let course = null;
    if (requireCourse) {
        course = Number(courseId);
        if (!Number.isInteger(course) || course < 1) {
            return { error: "Choose a course for this announcement" };
        }
    }
    if (typeof title !== "string" || title.trim().length < 3) {
        return { error: "Title must be at least 3 characters" };
    }
    if (title.trim().length > 150) {
        return { error: "Title must be at most 150 characters" };
    }
    if (typeof message !== "string" || message.trim().length < 5) {
        return { error: "Message must be at least 5 characters" };
    }
    if (message.trim().length > 2000) {
        return { error: "Message must be at most 2000 characters" };
    }

    return { data: { courseId: course, title: title.trim(), message: message.trim() } };
}
