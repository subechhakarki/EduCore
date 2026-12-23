import { useState } from "react";
import Alert from "../ui/Alert";
import ProfilePictureInput from "../ui/ProfilePictureInput";
import { profilePictureError } from "../../validators/authValidator";
import { removeProfilePicture, updateProfilePicture } from "../../api/authApi";
import { useAuth } from "../../context/authContext";
import { useToast } from "../../context/toastContext";

// Changes the logged-in user's picture and saves it straight away.
// Used on the My profile page and in the dashboard's "Your account" box.
// Students and instructors must have a picture; admins can remove theirs.
export default function ProfilePictureEditor({ user, size }) {
  const { updateUser } = useAuth();
  const toast = useToast();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const isAdmin = user.role === "admin";
  const missingPicture = !user.profile_picture && !isAdmin;

  // request = the API call to make: upload a new picture or remove the old one
  async function save(request) {
    setSaving(true);
    setError("");
    try {
      const data = await request();
      updateUser(data.user);
      toast.success(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handlePictureChange(file) {
    // The file picker was closed without choosing anything
    if (!file) return;
    const fileError = profilePictureError(file, user.role);
    if (fileError) {
      setError(fileError);
      return;
    }
    save(() => updateProfilePicture(file));
  }

  return (
    <div className="flex flex-col gap-3">
      {missingPicture && (
        <Alert>Please add a profile picture. It is required for students and teachers.</Alert>
      )}
      <ProfilePictureInput
        id="profile-picture"
        name={user.name}
        preview={user.profile_picture}
        onChange={handlePictureChange}
        optional={isAdmin}
        size={size}
        disabled={saving}
      />
      {isAdmin && user.profile_picture && (
        <button
          type="button"
          disabled={saving}
          onClick={() => save(removeProfilePicture)}
          className="w-fit text-[0.8125rem] font-semibold text-red-600 hover:underline disabled:opacity-60"
        >
          Remove picture
        </button>
      )}
      {saving && <p className="text-[0.8125rem] text-slate-500">Saving picture…</p>}
      <Alert>{error}</Alert>
    </div>
  );
}
