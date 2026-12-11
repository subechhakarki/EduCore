import Panel from "./Panel";
import RoleBadge from "./RoleBadge";
import { formatDateTime } from "../../utils/formatDate";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

// Shows the logged-in user's details from the backend (/api/auth/me)
export default function ProfileCard({ user }) {
  const rows = [
    { label: "Full name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Role", value: <RoleBadge role={user.role} /> },
    { label: "Account created", value: formatDateTime(user.created_at) },
  ];

  return (
    <Panel title="Your account">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-100 text-base font-bold text-brand-700">
          {initials(user.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-slate-900">{user.name}</p>
          <p className="truncate text-[13px] text-slate-500">{user.email}</p>
        </div>
      </div>
      <dl className="divide-y divide-slate-100 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 py-2.5">
            <dt className="text-slate-500">{row.label}</dt>
            <dd className="text-right font-medium break-all text-slate-900">{row.value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
