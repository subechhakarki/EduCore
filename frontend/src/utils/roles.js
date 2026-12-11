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
