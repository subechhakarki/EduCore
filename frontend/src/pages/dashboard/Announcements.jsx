import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/authContext";
import DashboardShell from "../../components/dashboard/DashboardShell";
import PageHeader from "../../components/dashboard/PageHeader";
import Panel from "../../components/dashboard/Panel";
import EmptyState from "../../components/ui/EmptyState";
import { SkeletonRows } from "../../components/ui/Skeleton";
import { useToast } from "../../context/toastContext";
import AnnouncementForm from "../../components/announcements/AnnouncementForm";
import AnnouncementItem from "../../components/announcements/AnnouncementItem";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Alert from "../../components/ui/Alert";
import { MegaphoneIcon } from "../../components/ui/Icons";
import {
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncements,
  updateAnnouncement,
} from "../../api/announcementsApi";
import { getMyCourses } from "../../api/coursesApi";
import { canManage, isStaff } from "../../utils/roles";

// /dashboard/announcements
// Students: read announcements from published courses.
// Teachers and admins: also post, edit and delete (CRUD).
export default function Announcements() {
  const { user } = useAuth();
  const toast = useToast();
  const staff = isStaff(user);

  const [announcements, setAnnouncements] = useState([]);
  const [courses, setCourses] = useState([]);
  const [courseFilter, setCourseFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getAnnouncements(), staff ? getMyCourses() : Promise.resolve({ courses: [] })])
      .then(([announcementData, courseData]) => {
        if (cancelled) return;
        setAnnouncements(announcementData.announcements);
        setCourses(courseData.courses);
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [staff]);

  // Edit/Delete buttons: author, the course's teacher, or an admin
  const canChange = (a) =>
    staff && (canManage(user, a.author_id) || user.id === a.instructor_id);

  // The form is above the list on phones, so scroll up to it
  function startEditing(announcement) {
    setEditing(announcement);
    formRef.current?.scrollIntoView({ block: "nearest" });
  }

  async function handleCreate(values) {
    const data = await createAnnouncement(values);
    setAnnouncements((list) => [data.announcement, ...list]);
    toast.success("Announcement posted");
  }

  async function handleUpdate(values) {
    const data = await updateAnnouncement(editing.id, values);
    setAnnouncements((list) => list.map((a) => (a.id === editing.id ? data.announcement : a)));
    setEditing(null);
    toast.success("Announcement updated");
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteAnnouncement(toDelete.id);
      setAnnouncements((list) => list.filter((a) => a.id !== toDelete.id));
      if (editing?.id === toDelete.id) setEditing(null);
      toast.success("Announcement deleted");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  }

  // Course names for the filter come from the announcements themselves
  const courseNames = [...new Map(announcements.map((a) => [a.course_id, a.course_title]))];
  const visible = courseFilter
    ? announcements.filter((a) => String(a.course_id) === courseFilter)
    : announcements;

  return (
    <DashboardShell>
      <PageHeader
        title="Announcements"
        subtitle={
          staff
            ? "Post news for the students on your courses, and edit or remove old posts."
            : "News from your teachers about the courses on EduCore."
        }
      />

      <div>
        <Alert>{error}</Alert>
      </div>

      <div className={`grid grid-cols-1 gap-6 ${staff ? "lg:grid-cols-3" : ""}`}>
        {staff && (
          <div ref={formRef} className="scroll-mt-20 lg:order-2">
            <Panel title={editing ? "Edit announcement" : "New announcement"}>
              <AnnouncementForm
                key={editing?.id ?? "new"}
                courses={courses}
                editing={editing}
                onSubmit={editing ? handleUpdate : handleCreate}
                onCancel={editing ? () => setEditing(null) : undefined}
              />
            </Panel>
          </div>
        )}

        <div className={staff ? "lg:order-1 lg:col-span-2" : ""}>
          <Panel
            title={staff ? "Posted announcements" : "Latest announcements"}
            action={
              courseNames.length > 1 && (
                <>
                  <label htmlFor="course-filter" className="sr-only">Filter by course</label>
                  <select
                    id="course-filter"
                    value={courseFilter}
                    onChange={(e) => setCourseFilter(e.target.value)}
                    className="h-9 max-w-52 max-[380px]:max-w-36 rounded-md border border-slate-300 bg-white px-2 text-sm outline-none focus:border-brand-600"
                  >
                    <option value="">All courses</option>
                    {courseNames.map(([id, title]) => (
                      <option key={id} value={String(id)}>{title}</option>
                    ))}
                  </select>
                </>
              )
            }
          >
            {loading ? (
              <SkeletonRows rows={4} label="Loading announcements" />
            ) : visible.length === 0 ? (
              <EmptyState
                icon={<MegaphoneIcon />}
                title="No announcements yet"
                text={staff ? "Use the form to post your first one." : "Check back later."}
              />
            ) : (
              <ul className="divide-y divide-slate-100">
                {visible.map((a) => (
                  <AnnouncementItem
                    key={a.id}
                    announcement={a}
                    onEdit={canChange(a) ? startEditing : undefined}
                    onDelete={canChange(a) ? setToDelete : undefined}
                  />
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this announcement?"
        message={toDelete ? `"${toDelete.title}" will be removed for every student.` : ""}
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </DashboardShell>
  );
}
