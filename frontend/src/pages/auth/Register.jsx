import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthCard from "../../components/auth/AuthCard";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import PasswordRules from "../../components/auth/PasswordRules";
import ProfilePictureInput from "../../components/ui/ProfilePictureInput";
import { validateRegister } from "../../validators/authValidator";
import { registerUser } from "../../api/authApi";
import { useAuth } from "../../context/authContext";
import { dashboardPath } from "../../utils/roles";
import { fileToDataUrl } from "../../utils/fileToDataUrl";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
    profilePicture: null,
  });
  const [picturePreview, setPicturePreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  // Already logged in? No need to register again
  if (user) {
    return <Navigate to={dashboardPath(user.role)} replace />;
  }

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    setForm(next);
    // After the first submit, errors update as the user fixes them
    if (triedSubmit) setErrors(validateRegister(next));
  }

  // Shows the picked picture right away (only if it is a valid image)
  async function handlePictureChange(file) {
    // The file picker was closed without choosing anything
    if (!file) return;
    const next = { ...form, profilePicture: file };
    setForm(next);
    if (triedSubmit) setErrors(validateRegister(next));
    const valid = !validateRegister(next).profilePicture;
    setPicturePreview(valid ? await fileToDataUrl(file).catch(() => "") : "");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTriedSubmit(true);
    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        profilePicture: form.profilePicture,
      });
      navigate("/login", {
        state: { registered: "Account created. Log in with your new email and password." },
      });
    } catch (error) {
      // 409 = email already registered
      if (error.status === 409) {
        setErrors({ email: error.message });
      } else {
        setServerError(error.message);
      }
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join free and start your first course today."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-600">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert>{serverError}</Alert>
        <ProfilePictureInput
          name={form.name}
          preview={picturePreview}
          onChange={handlePictureChange}
          error={errors.profilePicture}
        />
        <Input
          id="name"
          name="name"
          label="Full name"
          placeholder="Maya Gurung"
          autoComplete="name"
          maxLength={100}
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="name@example.com"
          autoComplete="email"
          maxLength={150}
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          maxLength={72}
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <PasswordRules password={form.password} />
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-[0.84375rem] text-slate-700">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={form.agreeTerms}
              onChange={handleChange}
              aria-invalid={errors.agreeTerms ? "true" : "false"}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-brand-600"
            />
            <span>
              I agree to the{" "}
              <Link
                to="/terms"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand-600 hover:underline"
              >
                Terms and Conditions
              </Link>
            </span>
          </label>
          {errors.agreeTerms && (
            <p className="mt-1.5 text-[0.78125rem] text-red-600">{errors.agreeTerms}</p>
          )}
        </div>
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Creating account…" : "Create account"}
        </Button>
        <p className="text-center text-[0.71875rem] text-slate-500">
          New accounts start as students. An admin can change your role.
        </p>
      </form>
    </AuthCard>
  );
}
