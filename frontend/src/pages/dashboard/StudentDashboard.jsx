import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/authContext";
import DashboardShell from "../../components/dashboard/DashboardShell";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import StatCard from "../../components/dashboard/StatCard";
import Panel from "../../components/dashboard/Panel";
import EmptyState from "../../components/ui/EmptyState";
import ProfileCard from "../../components/dashboard/ProfileCard";
import Button from "../../components/ui/Button";
import AnnouncementItem from "../../components/announcements/AnnouncementItem";
import { getAnnouncements } from "../../api/announcementsApi";
import {
  AwardIcon,
  BookIcon,
  CalendarIcon,
  ChartIcon,
  CheckCircleIcon,
  MegaphoneIcon,
} from "../../components/ui/Icons";

// Course data is not in the backend yet, so the numbers start at zero
const stats = [
  { label: "Active courses", value: 0, note: "0 completed", icon: <BookIcon /> },
  { label: "Lessons completed", value: 0, note: "No lessons started yet", icon: <CheckCircleIcon /> },
  { label: "Average grade", value: "—", note: "No graded work yet", icon: <ChartIcon /> },
  { label: "Certificates", value: 0, note: "Finish a course to earn one", icon: <AwardIcon /> },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);

  // Announcements come from the backend (published courses only)
  useEffect(() => {
    getAnnouncements().then((data) => setAnnouncements(data.announcements)).catch(() => {});
  }, []);

  return (
    <DashboardShell>
      <DashboardHeader user={user} subtitle="Here is where your learning stands today." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Panel
            title="Continue learning"
            action={
              <Link to="/courses" className="text-[0.8125rem] font-semibold text-brand-600 hover:underline">
                Browse more
              </Link>
            }
          >
            <EmptyState
              icon={<BookIcon />}
              title="You are not enrolled in any courses yet"
              text="Pick a course from the catalogue and your progress will show up here."
            >
              <Button as={Link} to="/courses">
                Explore courses
              </Button>
            </EmptyState>
          </Panel>

          <Panel title="Completion by course">
            <EmptyState
              icon={<ChartIcon />}
              title="No progress to show"
              text="Your completion chart appears once you start a course."
            />
          </Panel>
        </div>

        <div className="flex flex-col gap-6">
          <ProfileCard user={user} />
          <Panel title="Upcoming deadlines">
            <EmptyState icon={<CalendarIcon />} title="No deadlines" text="Assignments due soon will be listed here." />
          </Panel>
          <Panel
            title="Announcements"
            action={
              <Link to="/dashboard/announcements" className="text-[0.8125rem] font-semibold text-brand-600 hover:underline">
                See all
              </Link>
            }
          >
            {announcements.length === 0 ? (
              <EmptyState icon={<MegaphoneIcon />} title="No announcements" text="News from your teachers will show up here." />
            ) : (
              <ul className="divide-y divide-slate-100">
                {announcements.slice(0, 3).map((a) => (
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
