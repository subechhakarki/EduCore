import { useState } from "react";
import PasswordRules from "../auth/PasswordRules";
import Alert from "../ui/Alert";
import Button from "../ui/Button";
import Input from "../ui/Input";
import PasswordInput from "../ui/PasswordInput";
import ProfilePictureInput from "../ui/ProfilePictureInput";
import Select from "../ui/Select";
import { fileToDataUrl } from "../../utils/fileToDataUrl";
import { ROLE_LABELS } from "../../utils/roles";
import { profilePictureError } from "../../validators/authValidator";
import { validateUser } from "../../validators/userValidator";

const roleOptions = Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label }));

// Admin form to add a user (user = null) or to edit one
export default function UserForm({ user, isMe, onSubmit, onCancel }) {
  const isNew = !user;
  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    password: "",
    role: user?.role ?? "student",
    profilePicture: null,
  });
  const [preview, setPreview] = useState(user?.profile_picture ?? "");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);

  const check = (values) =>
    validateUser(values, { isNew, hasPicture: Boolean(user?.profile_picture) });

  function update(next) {
    setForm(next);
    // After the first submit, errors update as the admin fixes them
    if (triedSubmit) setErrors(check(next));
  }

  async function handlePictureChange(file) {
    if (!file) return;
    const pictureError = profilePictureError(file, form.role);
    if (pictureError) {
      setErrors((old) => ({ ...old, profilePicture: pictureError }));
      return;
    }
    const next = { ...form, profilePicture: file };
    setForm(next);
    setErrors((old) => ({ ...old, profilePicture: undefined }));
    setPreview(await fileToDataUrl(file).catch(() => ""));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTriedSubmit(true);
    const nextErrors = check(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      await onSubmit({ ...form, name: form.name.trim(), email: form.email.trim() });
    } catch (error) {
      // 409 = email already registered
      if (error.status === 409) setErrors({ email: error.message });
      else setServerError(error.message);
      setSaving(false);
    }
  }

  const handleChange = (e) => update({ ...form, [e.target.name]: e.target.value });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Alert>{serverError}</Alert>
      <ProfilePictureInput
        id="user-picture"
        name={form.name}
        preview={preview}
        onChange={handlePictureChange}
        error={errors.profilePicture}
        optional={form.role === "admin"}
      />
      <Input
        id="user-name"
        name="name"
        label="Full name"
        autoComplete="off"
        maxLength={100}
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <Input
        id="user-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="off"
        maxLength={150}
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />
      {isNew && (
        <>
          <PasswordInput
            id="user-password"
            name="password"
            label="First password"
            autoComplete="new-password"
            maxLength={72}
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            hint="Give this to the user. They can change it on My profile."
          />
          <PasswordRules password={form.password} />
        </>
      )}
      <div>
        <Select
          id="user-role"
          name="role"
          label="Role"
          options={roleOptions}
          value={form.role}
          onChange={handleChange}
          disabled={isMe}
          error={errors.role}
          className="disabled:cursor-not-allowed disabled:bg-slate-50"
        />
        {isMe && <p className="mt-1.5 text-xs text-slate-500">You cannot change your own role.</p>}
      </div>
      <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
        <Button variant="ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : isNew ? "Add user" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
