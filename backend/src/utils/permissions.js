import { ROLES } from "../constants/roles.js";

// Ownership check used after authorize(): admins can manage anything,
// instructors only what they own (ownerId = instructor_id or author_id).
export function canManage(user, ownerId) {
    return user.role === ROLES.ADMIN || user.id === ownerId;
}
