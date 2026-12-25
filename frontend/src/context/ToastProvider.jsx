import { useCallback, useMemo, useRef, useState } from "react";
import { ToastContext } from "./toastContext";
import Toast from "../components/ui/Toast";

const VISIBLE_MS = 4500;

// Short messages in the corner after something was saved or went wrong.
// They live here, above the pages, so they stay visible when the page changes.
export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const close = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const toast = useMemo(() => {
    function show(type, text) {
      const id = nextId.current++;
      setToasts((list) => [...list.slice(-2), { id, type, text }]);
      setTimeout(() => close(id), VISIBLE_MS);
    }
    return {
      success: (text) => show("success", text),
      error: (text) => show("error", text),
    };
  }, [close]);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-center gap-2 sm:left-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        {toasts.map((t) => (
          <Toast key={t.id} type={t.type} onClose={() => close(t.id)}>
            {t.text}
          </Toast>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
