import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../../components/auth/AuthCard";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import { validateLogin } from "../../validators/authValidator";
import { useAuth } from "../../context/authContext";
import { dashboardPath } from "../../utils/roles";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Message passed from the register page after a successful sign up,
  // or from the profile page after deleting an account
  const successMessage = location.state?.registered ?? location.state?.deleted;

  // Already logged in? Go straight to the dashboard
  if (user && !submitting) {
    return <Navigate to={dashboardPath(user.role)} replace />;
  }

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    // After the first submit, errors update as the user fixes them
    if (triedSubmit) setErrors(validateLogin(next));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTriedSubmit(true);
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const loggedInUser = await login({
        email: form.email.trim(),
        password: form.password,
      });
      navigate(dashboardPath(loggedInUser.role), { replace: true });
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to continue learning."
      footer={
        <>
          New to EduCore?{" "}
          <Link to="/register" className="font-semibold text-brand-600">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {successMessage && !serverError && <Alert type="success">{successMessage}</Alert>}
        <Alert>{serverError}</Alert>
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
          placeholder="••••••••"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          labelAction={
            <a href="#" className="text-[0.78125rem] font-semibold text-brand-600">
              Forgot password?
            </a>
          }
        />
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </AuthCard>
  );
}
