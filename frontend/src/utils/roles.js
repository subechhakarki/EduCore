// Roles come from the users table: admin, instructor, student
export const ROLE_LABELS = {
  admin: "Admin",
  instructor: "Teacher",
  student: "Student",
};

// Teachers and admins share one dashboard, students get their own
export function dashboardPath(role) {
  return role === "admin" || role === "instructor"
    ? "/dashboard/teacher"
    : "/dashboard/student";
}

// Teachers and admins can create and manage courses and announcements
export const STAFF_ROLES = ["instructor", "admin"];

export function isStaff(user) {
  return STAFF_ROLES.includes(user?.role);
}

// Same rule as the backend (backend/src/utils/permissions.js):
// admins can manage anything, teachers only what they own
export function canManage(user, ownerId) {
  return user?.role === "admin" || user?.id === ownerId;
}
