import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DashboardShell from "../../components/dashboard/DashboardShell";
import PageHeader from "../../components/dashboard/PageHeader";
import Panel from "../../components/dashboard/Panel";
import CourseForm from "../../components/courses/CourseForm";
import Alert from "../../components/ui/Alert";
import { SkeletonRows } from "../../components/ui/Skeleton";
import { ChevronLeft } from "../../components/ui/Icons";
import { createCourse, getCourse, updateCourse } from "../../api/coursesApi";
import { useAuth } from "../../context/authContext";
import { useToast } from "../../context/toastContext";
import { canManage } from "../../utils/roles";

// /dashboard/courses/new       -> create a course
// /dashboard/courses/:id/edit  -> edit a course (its teacher or an admin)
export default function CourseEditor() {
  const { id } = useParams();
  const isNew = !id;
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [initialValues, setInitialValues] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isNew) return;
    let cancelled = false;
    getCourse(id)
      .then(({ course }) => {
        if (cancelled) return;
        if (!canManage(user, course.instructor_id)) {
          setError("You can only edit your own courses.");
          return;
        }
        setInitialValues({
          title: course.title,
          description: course.description,
          category: course.category,
          level: course.level,
          totalSeats: String(course.total_seats),
          status: course.status,
        });
      })
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, [id, isNew, user]);

  async function handleSubmit(values) {
    if (isNew) {
      await createCourse(values);
      toast.success(`"${values.title}" was created`);
    } else {
      await updateCourse(id, values);
      toast.success(`"${values.title}" was updated`);
    }
    navigate("/dashboard/courses");
  }

  return (
    <DashboardShell>
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div>
          <Link
            to="/dashboard/courses"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-brand-600"
          >
            <ChevronLeft /> Back to courses
          </Link>
          <div className="mt-2">
            <PageHeader
              title={isNew ? "New course" : "Edit course"}
              subtitle={
                isNew
                  ? "Fill in the details. You can save it as a draft and publish later."
                  : "Change the details and save. Students see the changes straight away."
              }
            />
          </div>
        </div>

        <Panel title="Course details">
          {error ? (
            <Alert>{error}</Alert>
          ) : isNew ? (
            <CourseForm submitLabel="Create course" onSubmit={handleSubmit} />
          ) : initialValues ? (
            <CourseForm
              initialValues={initialValues}
              submitLabel="Save changes"
              onSubmit={handleSubmit}
            />
          ) : (
            <SkeletonRows rows={4} label="Loading course" />
          )}
        </Panel>
      </div>
    </DashboardShell>
  );
}
