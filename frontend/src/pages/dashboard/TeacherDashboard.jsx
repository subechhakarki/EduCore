import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/authContext";
import DashboardShell from "../../components/dashboard/DashboardShell";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatCard from "../../components/dashboard/StatCard";
import Panel from "../../components/dashboard/Panel";
import EmptyState from "../../components/ui/EmptyState";
import ProfileCard from "../../components/dashboard/ProfileCard";
import LatestUsers from "../../components/users/LatestUsers";
import StatusLabel from "../../components/courses/StatusLabel";
import AnnouncementItem from "../../components/announcements/AnnouncementItem";
import Button from "../../components/ui/Button";
import { getMyCourses } from "../../api/coursesApi";
import { getAnnouncements } from "../../api/announcementsApi";
import {
  BookIcon,
  ClipboardIcon,
  MegaphoneIcon,
  UsersIcon,
} from "../../components/ui/Icons";

// "to" = the action works now, no "to" = coming in a later sprint
const quickActions = [
  { label: "Create a course", text: "Add a new course as a draft or publish it.", to: "/dashboard/courses/new" },
  { label: "Post an announcement", text: "Message every student in a course.", to: "/dashboard/announcements" },
  { label: "Grade submissions", text: "Review work and give feedback." },
];

const adminActions = [
  { label: "Manage users", text: "Add, edit or remove accounts.", to: "/dashboard/users" },
  { label: "Manage categories", text: "Organise the course catalogue." },
];

export default function TeacherDashboard() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";
  const actions = isAdmin ? [...quickActions, ...adminActions] : quickActions;
  const [courses, setCourses] = useState([]);
  const [announcements, setAnnouncements] = useState([]);

  // Courses and announcements now come from the backend
  useEffect(() => {
    getMyCourses().then((data) => setCourses(data.courses)).catch(() => {});
    getAnnouncements().then((data) => setAnnouncements(data.announcements)).catch(() => {});
  }, []);

  const published = courses.filter((c) => c.status === "published").length;
  const stats = [
    { label: isAdmin ? "All courses" : "My courses", value: courses.length, note: `${published} published`, icon: <BookIcon /> },
    { label: "Students enrolled", value: 0, note: "Enrolment comes next sprint", icon: <UsersIcon /> },
    { label: "To grade", value: 0, note: "Submissions waiting", icon: <ClipboardIcon /> },
    { label: "Announcements", value: announcements.length, note: "Posted on your courses", icon: <MegaphoneIcon /> },
  ];

  return (
    <DashboardShell>
      <DashboardHeader
        user={user}
        subtitle={
          isAdmin
            ? "Manage EduCore's users, courses and teaching activity."
            : "Here is an overview of your courses and students."
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          {isAdmin && <LatestUsers />}

          <Panel
            title={isAdmin ? "All courses" : "Your courses"}
            action={
              <Link to="/dashboard/courses" className="text-[0.8125rem] font-semibold text-brand-600 hover:underline">
                Manage courses
              </Link>
            }
          >
            {courses.length === 0 ? (
              <EmptyState
                icon={<BookIcon />}
                title="No courses yet"
                text="Courses you create will be listed here."
              >
                <Button as={Link} to="/dashboard/courses/new">
                  Create a course
                </Button>
              </EmptyState>
            ) : (
              <ul className="divide-y divide-slate-100">
                {courses.slice(0, 4).map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <Link to={`/courses/${c.id}`} className="font-semibold text-slate-900 hover:text-brand-600">
                        {c.title}
                      </Link>
                      <p className="text-xs text-slate-500">
                        {c.category} · {c.level} · {c.total_seats} seats
                      </p>
                    </div>
                    <StatusLabel status={c.status} />
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="Grading queue">
            <EmptyState
              icon={<ClipboardIcon />}
              title="Nothing to grade"
              text="New assignment submissions from your students will appear here."
            />
          </Panel>
        </div>

        <div className="flex flex-col gap-6">
          <ProfileCard user={user} />
          <Panel title="Quick actions">
            <ul className="flex flex-col gap-2">
              {actions.map((action) => (
                <li key={action.label}>
                  {action.to ? (
                    <Link
                      to={action.to}
                      className="block rounded-md border border-slate-200 px-3 py-2.5 hover:border-brand-600"
                    >
                      <p className="text-sm font-semibold text-brand-700">{action.label}</p>
                      <p className="text-[0.78125rem] text-slate-500">{action.text}</p>
                    </Link>
                  ) : (
                    <div className="rounded-md border border-slate-200 px-3 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">{action.label}</p>
                        <span className="text-[0.6875rem] font-medium text-slate-400">Coming soon</span>
                      </div>
                      <p className="text-[0.78125rem] text-slate-500">{action.text}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Panel>
          <Panel
            title="Latest announcements"
            action={
              <Link to="/dashboard/announcements" className="text-[0.8125rem] font-semibold text-brand-600 hover:underline">
                See all
              </Link>
            }
          >
            {announcements.length === 0 ? (
              <EmptyState icon={<MegaphoneIcon />} title="No announcements yet" />
            ) : (
              <ul className="divide-y divide-slate-100">
                {announcements.slice(0, 2).map((a) => (
                  <AnnouncementItem key={a.id} announcement={a} />
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
    </DashboardShell>
  );
}
