import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Container from "../../components/layout/Container";
import Panel from "../../components/dashboard/Panel";
import EmptyState from "../../components/ui/EmptyState";
import AnnouncementItem from "../../components/announcements/AnnouncementItem";
import StatusLabel from "../../components/courses/StatusLabel";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import { ChevronLeft, MegaphoneIcon } from "../../components/ui/Icons";
import { getCourse } from "../../api/coursesApi";
import { getAnnouncements } from "../../api/announcementsApi";
import { useAuth } from "../../context/authContext";
import { canManage } from "../../utils/roles";
import { courseImage } from "../../utils/courseImage";
import { formatDateTime } from "../../utils/formatDate";
import pattern from "../../assets/pattern-blue.svg";

// /courses/:id: one course. Logged-in users also see its announcements.
export default function CourseDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      getCourse(id),
      user ? getAnnouncements({ courseId: id }) : Promise.resolve({ announcements: [] }),
    ])
      .then(([courseData, announcementData]) => {
        if (cancelled) return;
        setCourse(courseData.course);
        setAnnouncements(announcementData.announcements);
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id, user]);

  if (loading) {
    return <p className="py-24 text-center text-sm text-slate-500">Loading course…</p>;
  }

  if (error) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">{error}</h1>
        <p className="mt-2 text-slate-600">It may have been removed or is not published yet.</p>
        <div className="mt-6 flex justify-center">
          <Button as={Link} to="/courses">
            Back to catalogue
          </Button>
        </div>
      </Container>
    );
  }

  const isOwner = user && canManage(user, course.instructor_id);
  const details = [
    { label: "Category", value: course.category },
    { label: "Level", value: course.level },
    { label: "Seats", value: course.total_seats },
    { label: "Teacher", value: course.instructor_name },
    { label: "Last updated", value: formatDateTime(course.updated_at) },
  ];

  return (
    <>
      <section
        className="bg-brand-900 bg-cover bg-center text-white"
        style={{ backgroundImage: `url("${pattern}")` }}
      >
        <Container className="py-10">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1 text-sm font-medium text-white/85 hover:text-white"
          >
            <ChevronLeft /> All courses
          </Link>
          <p className="mt-4 text-sm font-semibold text-brand-200">{course.category}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{course.title}</h1>
          <p className="mt-2 text-white/85">
            {course.level} · Taught by {course.instructor_name}
          </p>
        </Container>
      </section>

      <div className="bg-slate-100 py-8">
        <Container className="grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            {course.status !== "published" && (
              <Alert>
                This course is a draft. Only you and admins can see it until it is published.
              </Alert>
            )}
            <Panel title="About this course">
              <p className="text-[0.9375rem] leading-relaxed whitespace-pre-line text-slate-700">
                {course.description}
              </p>
            </Panel>

            <Panel
              title="Announcements"
              action={
                isOwner && (
                  <Link
                    to="/dashboard/announcements"
                    className="text-[0.8125rem] font-semibold text-brand-600 hover:underline"
                  >
                    Post one
                  </Link>
                )
              }
            >
              {!user ? (
                <EmptyState
                  icon={<MegaphoneIcon />}
                  title="Log in to see announcements"
                  text="News from the teacher is only shown to EduCore members."
                >
                  <Button as={Link} to="/login" variant="outline">
                    Log in
                  </Button>
                </EmptyState>
              ) : announcements.length === 0 ? (
                <EmptyState icon={<MegaphoneIcon />} title="No announcements yet" />
              ) : (
                <ul className="divide-y divide-slate-100">
                  {announcements.map((a) => (
                    <AnnouncementItem key={a.id} announcement={a} showCourse={false} />
                  ))}
                </ul>
              )}
            </Panel>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <img src={courseImage(course)} alt="" className="aspect-video w-full object-cover" />
              <div className="p-5">
                <dl className="divide-y divide-slate-100 text-sm">
                  {details.map((row) => (
                    <div key={row.label} className="flex justify-between gap-3 py-2.5">
                      <dt className="text-slate-500">{row.label}</dt>
                      <dd className="text-right font-medium text-slate-900">{row.value}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-3 py-2.5">
                    <dt className="text-slate-500">Status</dt>
                    <dd><StatusLabel status={course.status} /></dd>
                  </div>
                </dl>
                {isOwner ? (
                  <Button as={Link} to={`/dashboard/courses/${course.id}/edit`} className="mt-4 w-full">
                    Edit course
                  </Button>
                ) : (
                  <>
                    <Button className="mt-4 w-full" disabled>
                      Enrol now
                    </Button>
                    <p className="mt-2 text-center text-xs text-slate-500">
                      Enrolment opens in the next sprint.
                    </p>
                  </>
                )}
              </div>
            </div>
          </aside>
        </Container>
      </div>
    </>
  );
}
