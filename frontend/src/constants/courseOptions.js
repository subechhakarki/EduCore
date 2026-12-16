// Must match backend/src/constants/courseOptions.js
export const CATEGORIES = ["Programming", "Design", "Business"];
export const LEVELS = ["Beginner", "Intermediate", "Advanced"];
export const STATUSES = ["draft", "published"];

export const STATUS_LABELS = {
  draft: "Draft",
  published: "Published",
};

// Starting values for the "New course" form
export const EMPTY_COURSE = {
  title: "",
  description: "",
  category: "",
  level: "Beginner",
  totalSeats: "30",
  status: "draft",
};
