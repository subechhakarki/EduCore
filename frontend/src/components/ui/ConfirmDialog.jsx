import { useEffect, useRef } from "react";
import Button from "./Button";

// "Are you sure?" box used before deleting something.
// children = extra content under the message, like a password field.
// Uses the browser's <dialog> element so Esc and focus work out of the box.
export default function ConfirmDialog({
  open,
  title,
  message,
  children,
  confirmLabel = "Delete",
  busy = false,
  onConfirm,
  onCancel,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-lg border border-slate-200 bg-white p-5 shadow-xl backdrop:bg-slate-900/40"
    >
      <h2 className="text-base font-bold text-slate-900">{title}</h2>
      <p className="mt-1.5 text-sm text-slate-600">{message}</p>
      {children && <div className="mt-4">{children}</div>}
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={busy}>
          {busy ? "Deleting…" : confirmLabel}
        </Button>
      </div>
    </dialog>
  );
}
