import DashboardShell from "../../components/dashboard/DashboardShell";
import PageHeader from "../../components/dashboard/PageHeader";
import RoleBadge from "../../components/dashboard/RoleBadge";
import DeleteAccount from "../../components/profile/DeleteAccount";
import DetailsForm from "../../components/profile/DetailsForm";
import PasswordForm from "../../components/profile/PasswordForm";
import ProfilePictureEditor from "../../components/profile/ProfilePictureEditor";
import ProfileSection from "../../components/profile/ProfileSection";
import { useAuth } from "../../context/authContext";
import { formatLongDate } from "../../utils/formatDate";
import { isStaff } from "../../utils/roles";

// /profile -> any logged-in user can see, edit or delete their own account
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

        <ProfileSection title="Your details" text="Your name and the email address you log in with.">
          <DetailsForm user={user} />
        </ProfileSection>

        <ProfileSection
          title="Password"
          text="You need your current password to set a new one."
        >
          <PasswordForm user={user} />
        </ProfileSection>

        <ProfileSection
          title="Delete account"
          text={
            isStaff(user)
              ? "Removes your account for good, together with every course and announcement you created."
              : "Removes your account and your details for good."
          }
        >
          <DeleteAccount />
        </ProfileSection>
      </div>
    </DashboardShell>
  );
}
