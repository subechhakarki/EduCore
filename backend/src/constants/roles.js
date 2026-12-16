// The three roles stored in users.role
export const ROLES = {
    ADMIN: "admin",
    INSTRUCTOR: "instructor",
    STUDENT: "student",
};

export const ALL_ROLES = Object.values(ROLES);

// Roles that are allowed to create and manage courses and announcements
export const STAFF_ROLES = [ROLES.ADMIN, ROLES.INSTRUCTOR];
