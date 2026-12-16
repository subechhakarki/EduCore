import { STATUS_LABELS } from "../../constants/courseOptions";

// Plain text label (same style as RoleBadge): blue when published, grey for drafts
export default function StatusLabel({ status }) {
  return (
    <span
      className={`text-sm font-semibold ${
        status === "published" ? "text-brand-700" : "text-slate-500"
      }`}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
