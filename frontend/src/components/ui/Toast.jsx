import { CheckCircleIcon, CloseIcon, WarningIcon } from "./Icons";

export default function Toast({ type, children, onClose }) {
  const isError = type === "error";
  return (
    <div
      className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border border-slate-200 bg-white py-3 pr-2 pl-3.5 text-slate-900 shadow-lg`}
    >
      <span className={`mt-0.5 ${isError ? "text-red-600" : "text-green-600"}`}>
        {isError ? <WarningIcon /> : <CheckCircleIcon />}
      </span>
      <p className="flex-1 pt-px text-sm font-medium">{children}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close message"
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-slate-100"
      >
        <CloseIcon size={16} />
      </button>
    </div>
  );
}
