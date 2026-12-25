import RoleBadge from "../dashboard/RoleBadge";
import Avatar from "../ui/Avatar";
import { formatDate } from "../../utils/formatDate";

// A table on laptops. On phones every row turns into a small block,
// so nothing has to scroll sideways.
export default function UserList({ users, me, onEdit, onDelete }) {
  return (
    <table className="block w-full text-left text-sm md:table">
      <thead className="sr-only bg-slate-50 md:not-sr-only md:table-header-group">
        <tr className="text-xs text-slate-500 uppercase">
          <th className="px-4 py-2.5 font-semibold">User</th>
          <th className="px-4 py-2.5 font-semibold">Role</th>
          <th className="hidden px-4 py-2.5 font-semibold xl:table-cell">Courses</th>
          <th className="px-4 py-2.5 font-semibold">Joined</th>
          <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody className="block divide-y divide-slate-100 md:table-row-group">
        {users.map((user) => {
          const isMe = user.id === me.id;
          return (
            <tr
              key={user.id}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 md:table-row"
            >
              <td className="col-span-2 min-w-0 md:px-4 md:py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name={user.name} src={user.profile_picture} />
                  <div className="min-w-0">
                    <p className="font-semibold break-words text-slate-900">
                      {user.name}
                      {isMe && <span className="text-xs font-normal text-slate-500"> (you)</span>}
                    </p>
                    <p className="text-xs break-all text-slate-500">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="md:px-4 md:py-3">
                <RoleBadge role={user.role} />
              </td>
              <td className="hidden px-4 py-3 text-slate-600 xl:table-cell">
                {user.role === "student" ? "" : user.course_count}
              </td>
              <td className="whitespace-nowrap text-slate-600 md:px-4 md:py-3">
                <span className="md:hidden">Joined </span>
                {formatDate(user.created_at)}
              </td>
              <td className="col-span-2 md:px-4 md:py-3">
                <div className="-mx-2 flex gap-1 md:mx-0 md:justify-end">
                  <button type="button" onClick={() => onEdit(user)} className="rounded-md px-2 py-1 text-[0.8125rem] font-semibold text-brand-600 hover:bg-brand-50">
                    Edit<span className="sr-only"> {user.name}</span>
                  </button>
                  {!isMe && (
                    <button type="button" onClick={() => onDelete(user)} className="rounded-md px-2 py-1 text-[0.8125rem] font-semibold text-red-600 hover:bg-red-50">
                      Delete<span className="sr-only"> {user.name}</span>
                    </button>
                  )}
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
