import { CATEGORIES, LEVELS, STATUSES } from "../constants/courseOptions.js";

// Checks the body of POST /api/courses and PUT /api/courses/:id.
// Returns { error } or { data } with cleaned-up values.
export function validateCourse(body) {
    const { title, description, category, level, totalSeats, status } = body ?? {};

    if (typeof title !== "string" || title.trim().length < 3) {
        return { error: "Title must be at least 3 characters" };
    }
    if (title.trim().length > 150) {
        return { error: "Title must be at most 150 characters" };
    }
    if (typeof description !== "string" || description.trim().length < 20) {
        return { error: "Description must be at least 20 characters" };
    }
    if (description.trim().length > 2000) {
        return { error: "Description must be at most 2000 characters" };
    }
    if (!CATEGORIES.includes(category)) {
        return { error: `Category must be one of: ${CATEGORIES.join(", ")}` };
    }
    if (!LEVELS.includes(level)) {
        return { error: `Level must be one of: ${LEVELS.join(", ")}` };
    }
    const seats = Number(totalSeats);
    if (!Number.isInteger(seats) || seats < 1 || seats > 500) {
        return { error: "Total seats must be a whole number from 1 to 500" };
    }
    if (!STATUSES.includes(status)) {
        return { error: "Status must be draft or published" };
    }

    return {
        data: {
            title: title.trim(),
            description: description.trim(),
            category,
            level,
            totalSeats: seats,
            status,
        },
    };
}
