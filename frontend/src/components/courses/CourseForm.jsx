import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateCourse } from "../../validators/courseValidator";
import {
  CATEGORIES,
  EMPTY_COURSE,
  LEVELS,
  STATUS_LABELS,
  STATUSES,
} from "../../constants/courseOptions";

const toOptions = (values, labels = {}) =>
  values.map((value) => ({ value, label: labels[value] ?? value }));

// Used to create a course and to edit one. onSubmit gets the cleaned values.
export default function CourseForm({ initialValues = EMPTY_COURSE, submitLabel, onSubmit }) {
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (triedSubmit) setErrors(validateCourse(next));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTriedSubmit(true);
    const nextErrors = validateCourse(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        totalSeats: Number(form.totalSeats),
      });
    } catch (error) {
      setServerError(error.message);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Alert>{serverError}</Alert>
      <Input
        id="title"
        name="title"
        label="Course title"
        placeholder="e.g. JavaScript Fundamentals"
        maxLength={150}
        value={form.title}
        onChange={handleChange}
        error={errors.title}
      />
      <Textarea
        id="description"
        name="description"
        label="Description"
        placeholder="What will students learn in this course?"
        hint={`${form.description.trim().length}/2000 characters (at least 20)`}
        maxLength={2000}
        rows={5}
        value={form.description}
        onChange={handleChange}
        error={errors.description}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          id="category"
          name="category"
          label="Category"
          placeholder="Choose a category"
          options={toOptions(CATEGORIES)}
          value={form.category}
          onChange={handleChange}
          error={errors.category}
        />
        <Select
          id="level"
          name="level"
          label="Level"
          options={toOptions(LEVELS)}
          value={form.level}
          onChange={handleChange}
          error={errors.level}
        />
        <Input
          id="totalSeats"
          name="totalSeats"
          type="number"
          min={1}
          max={500}
          label="Total seats"
          value={form.totalSeats}
          onChange={handleChange}
          error={errors.totalSeats}
        />
        <Select
          id="status"
          name="status"
          label="Status"
          options={toOptions(STATUSES, STATUS_LABELS)}
          value={form.status}
          onChange={handleChange}
          error={errors.status}
        />
      </div>
      <p className="text-xs text-slate-500">
        Drafts are only visible to you and admins. Published courses appear in the catalogue.
      </p>
      <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
        <Button as={Link} to="/dashboard/courses" variant="ghost">
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
