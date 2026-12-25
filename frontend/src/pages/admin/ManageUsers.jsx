import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardShell from "../../components/dashboard/DashboardShell";
import PageHeader from "../../components/dashboard/PageHeader";
import Panel from "../../components/dashboard/Panel";
import UserForm from "../../components/users/UserForm";
import UserList from "../../components/users/UserList";
import Alert from "../../components/ui/Alert";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Modal from "../../components/ui/Modal";
import EmptyState from "../../components/ui/EmptyState";
import Pagination from "../../components/ui/Pagination";
import { SkeletonRows } from "../../components/ui/Skeleton";
import { PlusIcon, SearchIcon, UsersIcon } from "../../components/ui/Icons";
import { createUser, deleteUser, getUsers, updateUser } from "../../api/usersApi";
import { useAuth } from "../../context/authContext";
import { useToast } from "../../context/toastContext";
import { ROLE_LABELS } from "../../utils/roles";

const PAGE_SIZE = 10;

// /dashboard/users (admins only): add, find, edit and delete users.
// The search, role and page live in the URL, so refreshing keeps your place.
export default function ManageUsers() {
  const { user: me, updateUser: updateMe } = useAuth();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const search = params.get("search") ?? "";
  const role = params.get("role") ?? "";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const [searchText, setSearchText] = useState(search);
  const [result, setResult] = useState(null); // null = first load
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0); // goes up to reload the list
  const [editing, setEditing] = useState(null); // a user, or "new"
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  function updateParams(next) {
    const merged = { search, role, page: "", ...next };
    setParams(Object.fromEntries(Object.entries(merged).filter(([, v]) => v)), { replace: true });
  }

  // Wait until the admin stops typing before searching
  useEffect(() => {
    if (searchText.trim() === search) return;
    const timer = setTimeout(() => {
      const next = { search: searchText.trim(), role };
      setParams(Object.fromEntries(Object.entries(next).filter(([, v]) => v)), { replace: true });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchText, search, role, setParams]);

  useEffect(() => {
    let cancelled = false;
    getUsers({ search, role, page, limit: PAGE_SIZE })
      .then((data) => {
        if (cancelled) return;
        setResult(data);
        setError("");
        // The last user on the last page was deleted: go to the new last page
        if (page > data.pagination.totalPages) {
          setParams(
            (old) => {
              old.set("page", data.pagination.totalPages);
              return old;
            },
            { replace: true },
          );
        }
      })
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, [search, role, page, version, setParams]);

  const reload = () => setVersion((v) => v + 1);

  async function handleSave(values) {
    const data =
      editing === "new" ? await createUser(values) : await updateUser(editing.id, values);
    if (data.user.id === me.id) updateMe(data.user);
    setEditing(null);
    reload();
    toast.success(data.message);
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      const data = await deleteUser(toDelete.id);
      toast.success(data.message);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  }

  function clearFilters() {
    setSearchText("");
    setParams({}, { replace: true });
  }

  const pagination = result?.pagination;
  const filtered = Boolean(search || role);
  const first = pagination ? (pagination.page - 1) * pagination.limit + 1 : 0;

  return (
    <DashboardShell>
      <PageHeader
        title="Manage users"
        subtitle="Add people, fix their details, change their role or remove them."
        action={
          <Button onClick={() => setEditing("new")}>
            <PlusIcon size={16} /> Add user
          </Button>
        }
      />

      <Alert>{error}</Alert>

      <Panel
        title="Users"
        action={
          pagination && (
            <span className="text-[0.8125rem] text-slate-500" aria-live="polite">
              {pagination.total} {pagination.total === 1 ? "user" : "users"}
            </span>
          )
        }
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
              maxLength={100}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="h-10 w-full rounded-md border border-slate-300 pr-3 pl-9 text-sm outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15"
            />
          </div>
          <label htmlFor="role-filter" className="sr-only">Filter by role</label>
          <select
            id="role-filter"
            value={role}
            onChange={(e) => updateParams({ role: e.target.value })}
            className="h-10 rounded-md border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-600"
          >
            <option value="">All roles</option>
            {Object.entries(ROLE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}s</option>
            ))}
          </select>
        </form>

        {!result ? (
          !error && <SkeletonRows rows={6} label="Loading users" />
        ) : result.users.length === 0 ? (
          <EmptyState
            icon={<UsersIcon />}
            title={filtered ? "No users match your search" : "No users yet"}
            text={filtered ? "Check the spelling, or look in all roles." : undefined}
          >
            {filtered && (
              <Button variant="outline" onClick={clearFilters}>
                Show everyone
              </Button>
            )}
          </EmptyState>
        ) : (
          <div className="overflow-hidden rounded-md border border-slate-200">
            <UserList users={result.users} me={me} onEdit={setEditing} onDelete={setToDelete} />
          </div>
        )}

        {pagination?.total > 0 && result.users.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.8125rem] text-slate-500">
              Showing {first} to {first + result.users.length - 1} of {pagination.total}
            </p>
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              onChange={(next) => updateParams({ page: next > 1 ? String(next) : "" })}
            />
          </div>
        )}
      </Panel>

      {editing && (
        <Modal
          title={editing === "new" ? "Add user" : `Edit ${editing.name}`}
          onClose={() => setEditing(null)}
        >
          <UserForm
            user={editing === "new" ? null : editing}
            isMe={editing.id === me.id}
            onSubmit={handleSave}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title={toDelete ? `Delete ${toDelete.name}?` : ""}
        message={
          toDelete?.course_count > 0
            ? `Their ${toDelete.course_count === 1 ? "course" : `${toDelete.course_count} courses`} and every announcement on ${toDelete.course_count === 1 ? "it" : "them"} will be deleted too. This cannot be undone.`
            : "Their account is removed for good. This cannot be undone."
        }
        confirmLabel="Delete user"
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </DashboardShell>
  );
}
