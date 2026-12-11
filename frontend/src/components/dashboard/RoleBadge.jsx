import { ROLE_LABELS } from "../../utils/roles";

const styles = {
  admin: "bg-purple-50 text-purple-700 ring-purple-200",
  instructor: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  student: "bg-brand-50 text-brand-700 ring-brand-200",
};

export default function RoleBadge({ role, label }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[role] ?? styles.student
      }`}
    >
      {label ?? ROLE_LABELS[role] ?? role}
    </span>
  );
}
