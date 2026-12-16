import { useState } from "react";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateAnnouncement } from "../../validators/announcementValidator";

const EMPTY = { courseId: "", title: "", message: "" };

// Post a new announcement, or edit one when `editing` is given.
// The course can't be changed while editing.
export default function AnnouncementForm({ courses, editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    editing
      ? { courseId: String(editing.course_id), title: editing.title, message: editing.message }
      : EMPTY,
  );
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);
  const options = { requireCourse: !editing };

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (triedSubmit) setErrors(validateAnnouncement(next, options));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setTriedSubmit(true);
    const nextErrors = validateAnnouncement(form, options);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        courseId: form.courseId,
        title: form.title.trim(),
        message: form.message.trim(),
      });
      if (!editing) {
        setForm(EMPTY);
        setTriedSubmit(false);
      }
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Alert>{serverError}</Alert>
      {editing ? (
        <p className="text-sm text-slate-600">
          Course: <span className="font-semibold text-slate-900">{editing.course_title}</span>
        </p>
      ) : (
        <Select
          id="courseId"
          name="courseId"
          label="Course"
          placeholder={courses.length ? "Choose a course" : "Create a course first"}
          options={courses.map((c) => ({ value: String(c.id), label: c.title }))}
          value={form.courseId}
          onChange={handleChange}
          error={errors.courseId}
        />
      )}
      <Input
        id="announcement-title"
        name="title"
        label="Title"
        placeholder="e.g. Live session on Thursday"
        maxLength={150}
        value={form.title}
        onChange={handleChange}
        error={errors.title}
      />
      <Textarea
        id="announcement-message"
        name="message"
        label="Message"
        placeholder="Write your message to the students"
        maxLength={2000}
        rows={4}
        value={form.message}
        onChange={handleChange}
        error={errors.message}
      />
      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button variant="ghost" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : editing ? "Save changes" : "Post announcement"}
        </Button>
      </div>
    </form>
  );
}
