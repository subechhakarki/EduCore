import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Panel from "../dashboard/Panel";
import RoleBadge from "../dashboard/RoleBadge";
import Alert from "../ui/Alert";
import Avatar from "../ui/Avatar";
import { SkeletonRows } from "../ui/Skeleton";
import { getUsers } from "../../api/usersApi";
import { formatDate } from "../../utils/formatDate";

// The five newest accounts, on the admin dashboard.
// The full list with add, edit and delete is on /dashboard/users.
export default function LatestUsers() {
  const [users, setUsers] = useState(null); // null = still loading
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getUsers({ limit: 5 })
      .then((data) => !cancelled && setUsers(data.users))
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Panel
      title="Newest users"
      action={
        <Link to="/dashboard/users" className="text-[0.8125rem] font-semibold text-brand-600 hover:underline">
          Manage users
        </Link>
      }
    >
      <Alert>{error}</Alert>
      {!users ? (
        !error && <SkeletonRows rows={5} label="Loading users" />
      ) : (
        <ul className="divide-y divide-slate-100">
          {users.map((user) => (
            <li key={user.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <Avatar name={user.name} src={user.profile_picture} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
              <div className="text-right">
                <RoleBadge role={user.role} />
                <p className="text-xs text-slate-500">{formatDate(user.created_at)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
