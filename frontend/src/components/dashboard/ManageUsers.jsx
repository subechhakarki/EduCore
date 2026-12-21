import { useEffect, useState } from "react";
import Panel from "./Panel";
import RoleBadge from "./RoleBadge";
import EmptyState from "../ui/EmptyState";
import Alert from "../ui/Alert";
import Avatar from "../ui/Avatar";
import { SearchIcon, UsersIcon } from "../ui/Icons";
import { getUsers, updateUserRole } from "../../api/usersApi";
import { formatDateTime } from "../../utils/formatDate";
import { ROLE_LABELS } from "../../utils/roles";

const ROLES = ["student", "instructor", "admin"];

// Admin only: list every user and promote or demote them
export default function ManageUsers({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [savingId, setSavingId] = useState(null);

  // Reload the list when the search or filter changes (small delay while typing)
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(() => {
      getUsers({ search: search.trim(), role: roleFilter })
        .then((data) => {
          if (!cancelled) {
            setUsers(data.users);
            setError("");
          }
        })
        .catch((err) => !cancelled && setError(err.message))
        .finally(() => !cancelled && setLoading(false));
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search, roleFilter]);

  async function handleRoleChange(user, role) {
    setSavingId(user.id);
    setMessage("");
    setError("");
    try {
      const data = await updateUserRole(user.id, role);
      setUsers((list) => list.map((u) => (u.id === user.id ? data.user : u)));
      setMessage(`${user.name} is now ${ROLE_LABELS[role] === "Admin" ? "an" : "a"} ${ROLE_LABELS[role].toLowerCase()}.`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <Panel
      title="Manage users"
      action={<span className="text-[0.8125rem] text-slate-500">{users.length} shown</span>}
    >
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="mb-4 flex flex-col gap-2 sm:flex-row"
      >
        <div className="relative flex-1">
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </span>
          <label htmlFor="user-search" className="sr-only">Search users</label>
          <input
            id="user-search"
            type="search"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-md border border-slate-300 pr-3 pl-9 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15"
          />
        </div>
        <label htmlFor="role-filter" className="sr-only">Filter by role</label>
        <select
          id="role-filter"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-600"
        >
          <option value="">All roles</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>{ROLE_LABELS[r]}s</option>
          ))}
        </select>
      </form>

      <div className="mb-3 flex flex-col gap-2">
        <Alert type="success">{message}</Alert>
        <Alert>{error}</Alert>
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-slate-500">Loading users…</p>
      ) : users.length === 0 ? (
        <EmptyState icon={<UsersIcon />} title="No users match your search" />
      ) : (
        <div className="overflow-x-auto rounded-md border border-slate-200">
          <table className="w-full min-w-[35rem] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-2.5 font-semibold">User</th>
                <th className="px-4 py-2.5 font-semibold">Role</th>
                <th className="px-4 py-2.5 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => {
                const isMe = u.id === currentUser.id;
                return (
                  <tr key={u.id}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={u.name} src={u.profile_picture} />
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">
                            {u.name}{" "}
                            {isMe && <span className="text-xs font-normal text-slate-500">(you)</span>}
                          </p>
                          <p className="text-xs text-slate-500">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {isMe ? (
                        <RoleBadge role={u.role} />
                      ) : (
                        <>
                          <label htmlFor={`role-${u.id}`} className="sr-only">
                            Role for {u.name}
                          </label>
                          <select
                            id={`role-${u.id}`}
                            value={u.role}
                            disabled={savingId === u.id}
                            onChange={(e) => handleRoleChange(u, e.target.value)}
                            className="h-9 w-36 rounded-md border border-slate-300 bg-white px-2 text-sm outline-none focus:border-brand-600 disabled:opacity-60"
                          >
                            {ROLES.map((r) => (
                              <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                            ))}
                          </select>
                        </>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{formatDateTime(u.created_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
