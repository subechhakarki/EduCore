import { CATEGORIES, LEVELS, STATUSES } from "../constants/courseOptions";

// Same rules as backend/src/validators/courseValidator.js
export function validateCourse({ title, description, category, level, totalSeats, status }) {
  const errors = {};
  const t = title.trim();
  const d = description.trim();
  const seats = Number(totalSeats);

  if (t.length < 3) errors.title = "Title must be at least 3 characters";
  else if (t.length > 150) errors.title = "Title must be at most 150 characters";

  if (d.length < 20) errors.description = "Description must be at least 20 characters";
  else if (d.length > 2000) errors.description = "Description must be at most 2000 characters";

  if (!CATEGORIES.includes(category)) errors.category = "Choose a category";
  if (!LEVELS.includes(level)) errors.level = "Choose a level";

  if (String(totalSeats).trim() === "" || !Number.isInteger(seats) || seats < 1 || seats > 500) {
    errors.totalSeats = "Enter a whole number from 1 to 500";
  }
  if (!STATUSES.includes(status)) errors.status = "Choose draft or published";

  return errors;
}
