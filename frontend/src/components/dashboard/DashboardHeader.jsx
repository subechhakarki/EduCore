import { formatLongDate } from "../../utils/formatDate";
import { ROLE_LABELS } from "../../utils/roles";
import RoleBadge from "./RoleBadge";

// "Friday, 11 December 2026 / Welcome back, Maya"
export default function DashboardHeader({ user, subtitle }) {
  const firstName = user.name.split(" ")[0];
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-[0.8125rem] text-slate-500">{formatLongDate()}</p>
        <h1 className="mt-1 text-[1.625rem] font-extrabold tracking-tight text-slate-900">
          Welcome back, {firstName}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
      </div>
      <p className="text-sm text-slate-600">
        Signed in as <RoleBadge role={user.role} label={ROLE_LABELS[user.role] ?? user.role} />
      </p>
    </div>
  );
}
