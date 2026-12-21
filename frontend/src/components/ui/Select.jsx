// Dropdown with the same look as Input. options: [{ value, label }]
export default function Select({ label, id, error, options, placeholder, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-slate-900">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? "true" : "false"}
        className={`h-10 w-full cursor-pointer rounded-md border bg-white px-3 text-[0.90625rem]
text-slate-900 outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15 ${
          error ? "border-red-500" : "border-slate-300"
        } ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-[0.78125rem] text-red-600">{error}</p>}
    </div>
  );
}
