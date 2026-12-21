import { useState } from "react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import { updateProfile } from "../../api/authApi";
import { useAuth } from "../../context/authContext";
import { validateDetails } from "../../validators/authValidator";

// Edit name and email. The password field only shows when the email changes.
export default function DetailsForm({ user }) {
  const { updateUser } = useAuth();
  const [form, setForm] = useState({ name: user.name, email: user.email, currentPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);

  const isNewEmail = (email) => email.trim().toLowerCase() !== user.email;
  const emailChanged = isNewEmail(form.email);
  const changed = emailChanged || form.name.trim() !== user.name;

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    setMessage("");
    // After the first submit, errors update as the user fixes them
    if (triedSubmit) setErrors(validateDetails(next, isNewEmail(next.email)));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTriedSubmit(true);
    const nextErrors = validateDetails(form, emailChanged);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const data = await updateProfile({
        name: form.name.trim(),
        email: form.email.trim(),
        currentPassword: emailChanged ? form.currentPassword : undefined,
      });
      updateUser(data.user);
      setForm({ name: data.user.name, email: data.user.email, currentPassword: "" });
      setTriedSubmit(false);
      setMessage("Your details were saved.");
    } catch (error) {
      // 409 = email already registered, 403 = wrong current password
      if (error.status === 409) setErrors({ email: error.message });
      else if (error.status === 403) setErrors({ currentPassword: error.message });
      else setServerError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Input
        id="profile-name"
        name="name"
        label="Full name"
        autoComplete="name"
        maxLength={100}
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Input
        id="profile-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        maxLength={150}
        value={form.email}
        onChange={handleChange}
        error={errors.email}
        hint="You use this to log in."
      />
      {emailChanged && (
        <PasswordInput
          id="details-current-password"
          name="currentPassword"
          label="Current password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
          error={errors.currentPassword}
          hint="Needed because you are changing your email."
        />
      )}
      <Alert type="success">{message}</Alert>
      <Alert>{serverError}</Alert>
      <Button type="submit" disabled={saving || !changed} className="w-full sm:w-fit">
        {saving ? "Saving…" : "Save details"}
      </Button>
    </form>
  );
}
