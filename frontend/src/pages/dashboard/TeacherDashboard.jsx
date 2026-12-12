import { useAuth } from "../../context/authContext";
import DashboardShell from "../../components/dashboard/DashboardShell";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatCard from "../../components/dashboard/StatCard";
import Panel from "../../components/dashboard/Panel";
import EmptyState from "../../components/dashboard/EmptyState";
import ProfileCard from "../../components/dashboard/ProfileCard";
import ManageUsers from "../../components/dashboard/ManageUsers";
import {
  BookIcon,
  ClipboardIcon,
  MegaphoneIcon,
  UsersIcon,
} from "../../components/ui/Icons";

// Course data is not in the backend yet, so the numbers start at zero
const stats = [
  { label: "My courses", value: 0, note: "0 published", icon: <BookIcon /> },
  { label: "Students enrolled", value: 0, note: "Across all your courses", icon: <UsersIcon /> },
  { label: "To grade", value: 0, note: "Submissions waiting", icon: <ClipboardIcon /> },
  { label: "Announcements", value: 0, note: "Posted this month", icon: <MegaphoneIcon /> },
];

const quickActions = [
  { label: "Create a course", text: "Add modules, lessons and materials." },
  { label: "Post an announcement", text: "Message every student in a course." },
  { label: "Grade submissions", text: "Review work and give feedback." },
];

const adminActions = [
  { label: "Manage categories", text: "Organise the course catalogue." },
];

export default function TeacherDashboard() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";
  const actions = isAdmin ? [...adminActions, ...quickActions] : quickActions;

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
          {isAdmin && <ManageUsers currentUser={user} />}

          <Panel title={isAdmin ? "All courses" : "Your courses"}>
            <EmptyState
              icon={<BookIcon />}
              title="No courses yet"
              text="Courses you create will be listed here with their enrolment and progress."
            />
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
                <li
                  key={action.label}
                  className="rounded-md border border-slate-200 px-3 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">{action.label}</p>
                    <span className="text-[11px] font-medium text-slate-400">Coming soon</span>
                  </div>
                  <p className="text-[12.5px] text-slate-500">{action.text}</p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </DashboardShell>
  );
}
