import { ROLE_LABELS } from "../../utils/roles";

// Plain role label in the EduCore blue (same for every role)
export default function RoleBadge({ role, label }) {
  return (
    <span className="text-sm font-semibold text-brand-700">
      {label ?? ROLE_LABELS[role] ?? role}
    </span>
  );
}
