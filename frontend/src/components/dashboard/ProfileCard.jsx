import { Link } from "react-router-dom";
import Panel from "./Panel";
import RoleBadge from "./RoleBadge";
import ProfilePictureEditor from "../profile/ProfilePictureEditor";
import { formatDateTime } from "../../utils/formatDate";

// Shows the logged-in user's details from the backend (/api/auth/me)
export default function ProfileCard({ user }) {
  const rows = [
    { label: "Full name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Role", value: <RoleBadge role={user.role} /> },
    { label: "Account created", value: formatDateTime(user.created_at) },
  ];

  return (
    <Panel
      title="Your account"
      action={
        <Link to="/profile" className="text-[0.8125rem] font-semibold text-brand-600 hover:underline">
          Edit profile
        </Link>
      }
    >
      <div className="mb-4">
        <ProfilePictureEditor user={user} />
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
