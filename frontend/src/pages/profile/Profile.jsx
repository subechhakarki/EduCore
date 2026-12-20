import DashboardShell from "../../components/dashboard/DashboardShell";
import PageHeader from "../../components/dashboard/PageHeader";
import RoleBadge from "../../components/dashboard/RoleBadge";
import ProfilePictureEditor from "../../components/profile/ProfilePictureEditor";
import ProfileSection from "../../components/profile/ProfileSection";
import { useAuth } from "../../context/authContext";
import { formatLongDate } from "../../utils/formatDate";

// /profile -> any logged-in user can see their own account
export default function Profile() {
  const { user } = useAuth();

  return (
    <DashboardShell>
      <PageHeader
        title="My profile"
        subtitle={
          <>
            <RoleBadge role={user.role} /> account, created on {formatLongDate(user.created_at)}
          </>
        }
      />

      <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        <ProfileSection
          title="Picture"
          text="Shown in the menu at the top and next to your name. A new picture is saved as soon as you choose it."
        >
          <ProfilePictureEditor user={user} size="xl" />
        </ProfileSection>
      </div>
    </DashboardShell>
  );
}
