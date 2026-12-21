import { useState } from "react";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import PasswordInput from "../ui/PasswordInput";
import PasswordRules from "../auth/PasswordRules";
import { updateProfile } from "../../api/authApi";
import { validatePasswordChange } from "../../validators/authValidator";

const EMPTY = { currentPassword: "", newPassword: "", confirmPassword: "" };

export default function PasswordForm({ user }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    setMessage("");
    if (triedSubmit) setErrors(validatePasswordChange(next));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTriedSubmit(true);
    const nextErrors = validatePasswordChange(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      // Name and email stay the same, only the password changes
      await updateProfile({
        name: user.name,
        email: user.email,
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setForm(EMPTY);
      setTriedSubmit(false);
      setMessage("Your password was changed. Use the new one next time you log in.");
    } catch (error) {
      // 403 = wrong current password
      if (error.status === 403) setErrors({ currentPassword: error.message });
      else setServerError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <PasswordInput
        id="current-password"
        name="currentPassword"
        label="Current password"
        autoComplete="current-password"
        value={form.currentPassword}
        onChange={handleChange}
        error={errors.currentPassword}
      />
      <PasswordInput
        id="new-password"
        name="newPassword"
        label="New password"
        autoComplete="new-password"
        maxLength={72}
        value={form.newPassword}
        onChange={handleChange}
        error={errors.newPassword}
      />
      <PasswordRules password={form.newPassword} />
      <PasswordInput
        id="confirm-password"
        name="confirmPassword"
        label="Confirm new password"
        autoComplete="new-password"
        value={form.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />
      <Alert type="success">{message}</Alert>
      <Alert>{serverError}</Alert>
      <Button type="submit" disabled={saving} className="w-full sm:w-fit">
        {saving ? "Saving…" : "Change password"}
      </Button>
    </form>
  );
}
