import { Link } from "react-router-dom";
import { formatDateTime } from "../../utils/formatDate";

// One announcement in a list. Edit and Delete only show when the
// parent passes onEdit / onDelete (the user is allowed to manage it).
export default function AnnouncementItem({ announcement: a, showCourse = true, onEdit, onDelete }) {
  const edited = a.updated_at && a.updated_at !== a.created_at;
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          {showCourse && (
            <Link
              to={`/courses/${a.course_id}`}
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              {a.course_title}
            </Link>
          )}
          <h3 className="text-[0.9375rem] font-bold text-slate-900">{a.title}</h3>
        </div>
        {(onEdit || onDelete) && (
          <div className="flex gap-1">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(a)}
                className="rounded-md px-2 py-1 text-[0.8125rem] font-semibold text-brand-600 hover:bg-brand-50"
              >
                Edit<span className="sr-only"> {a.title}</span>
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(a)}
                className="rounded-md px-2 py-1 text-[0.8125rem] font-semibold text-red-600 hover:bg-red-50"
              >
                Delete<span className="sr-only"> {a.title}</span>
              </button>
            )}
          </div>
        )}
      </div>
      <p className="mt-1 text-sm whitespace-pre-line text-slate-700">{a.message}</p>
      <p className="mt-1.5 text-xs text-slate-500">
        {a.author_name} · {formatDateTime(a.created_at)}
        {edited && " · edited"}
      </p>
    </li>
  );
}
