export default function Input({
  label,
  id,
  error,
  hint,
  labelAction,
  className = "",
  children,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-slate-900">
          {label}
        </label>
        {labelAction}
      </div>
      <div className="relative">
        <input
          id={id}
          aria-invalid={error ? "true" : "false"}
          className={`h-10 w-full rounded-md border bg-white px-3 text-[0.90625rem]
text-slate-900 outline-none placeholder:text-slate-400
focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 ${
            error ? "border-red-500" : "border-slate-300"
          } ${className}`}
          {...props}
        />
        {children}
      </div>
      {error ? (
        <p className="text-[0.78125rem] text-red-600">{error}</p>
      ) : (
        hint && <p className="text-xs text-slate-500">{hint}</p>
      )}
    </div>
  );
}
