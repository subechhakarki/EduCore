import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";

// Box in the middle of the screen, used for longer forms.
// Uses the browser's <dialog> element so Esc and focus work out of the box.
export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg rounded-lg border border-slate-200 bg-white p-0 shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
        <h2 id="modal-title" className="text-base font-bold text-slate-900">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-mr-2 grid h-10 w-10 place-items-center rounded-md text-slate-500 hover:bg-slate-100"
        >
          <CloseIcon size={18} />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
