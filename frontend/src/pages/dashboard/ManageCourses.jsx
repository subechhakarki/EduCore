import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/authContext";
import DashboardShell from "../../components/dashboard/DashboardShell";
import PageHeader from "../../components/dashboard/PageHeader";
import Panel from "../../components/dashboard/Panel";
import EmptyState from "../../components/ui/EmptyState";
import { SkeletonRows } from "../../components/ui/Skeleton";
import StatusLabel from "../../components/courses/StatusLabel";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import { BookIcon } from "../../components/ui/Icons";
import { deleteCourse, getMyCourses } from "../../api/coursesApi";
import { formatDateTime } from "../../utils/formatDate";

// /dashboard/courses (teachers and admins only)
// Teachers see and manage their own courses, admins see every course.
export default function ManageCourses() {
  const { user } = useAuth();
  const location = useLocation();
  const isAdmin = user.role === "admin";

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Message from the editor page after saving ("Course created")
  const [message, setMessage] = useState(location.state?.message ?? "");
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getMyCourses()
      .then((data) => !cancelled && setCourses(data.courses))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleDelete() {
    setDeleting(true);
    try {
      const data = await deleteCourse(toDelete.id);
      setCourses((list) => list.filter((c) => c.id !== toDelete.id));
      setMessage(data.message);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  }

  const published = courses.filter((c) => c.status === "published").length;

  return (
    <DashboardShell>
      <PageHeader
        title={isAdmin ? "All courses" : "My courses"}
        subtitle={`${courses.length} ${courses.length === 1 ? "course" : "courses"} · ${published} published`}
        action={
          <Button as={Link} to="/dashboard/courses/new">
            New course
          </Button>
        }
      />

      <div className="flex flex-col gap-2">
        <Alert type="success">{message}</Alert>
        <Alert>{error}</Alert>
      </div>

      <Panel title="Courses">
        {loading ? (
          <SkeletonRows rows={4} label="Loading courses" />
        ) : courses.length === 0 ? (
          <EmptyState
            icon={<BookIcon />}
            title="No courses yet"
            text="Create your first course. You can keep it as a draft until it is ready."
          >
            <Button as={Link} to="/dashboard/courses/new">
              Create a course
            </Button>
          </EmptyState>
        ) : (
          <div className="overflow-x-auto rounded-md border border-slate-200">
            <table className="w-full min-w-[45rem] text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Course</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                  <th className="px-4 py-2.5 font-semibold">Seats</th>
                  <th className="px-4 py-2.5 font-semibold">Updated</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {courses.map((c) => (
                  <tr key={c.id}>
                    <td className="px-4 py-3">
                      <Link
                        to={`/courses/${c.id}`}
                        className="font-semibold text-slate-900 hover:text-brand-600"
                      >
                        {c.title}
                      </Link>
                      <p className="text-xs text-slate-500">
                        {c.category} · {c.level}
                        {isAdmin && ` · ${c.instructor_name}`}
                        {` · ${c.announcement_count} announcement${c.announcement_count === 1 ? "" : "s"}`}
                      </p>
                    </td>
                    <td className="px-4 py-3"><StatusLabel status={c.status} /></td>
                    <td className="px-4 py-3 text-slate-600">{c.total_seats}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDateTime(c.updated_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Link
                          to={`/dashboard/courses/${c.id}/edit`}
                          className="rounded-md px-2 py-1 text-[0.8125rem] font-semibold text-brand-600 hover:bg-brand-50"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setToDelete(c)}
                          className="rounded-md px-2 py-1 text-[0.8125rem] font-semibold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this course?"
        message={
          toDelete
            ? `"${toDelete.title}" and its announcements will be deleted. This cannot be undone.`
            : ""
        }
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </DashboardShell>
  );
}
