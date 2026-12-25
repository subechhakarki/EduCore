// White box with a title, used for every dashboard section
export default function Panel({ title, action, children, className = "" }) {
  return (
    <section className={`rounded-lg border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-[0.9375rem] font-bold text-slate-900">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
