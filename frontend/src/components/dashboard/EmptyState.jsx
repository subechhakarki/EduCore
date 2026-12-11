// Shown inside a panel when there is nothing to list yet
export default function EmptyState({ icon, title, text, children }) {
  return (
    <div className="flex flex-col items-center rounded-md border border-dashed border-slate-300 px-4 py-8 text-center">
      {icon && (
        <span className="mb-3 grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-500">
          {icon}
        </span>
      )}
      <p className="text-sm font-semibold text-slate-800">{title}</p>
      {text && <p className="mt-1 max-w-xs text-[13px] text-slate-500">{text}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}
