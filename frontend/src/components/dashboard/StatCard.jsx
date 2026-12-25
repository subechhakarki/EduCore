// One of the four summary cards at the top of a dashboard
export default function StatCard({ label, value, note, icon }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[0.8125rem] font-medium text-slate-600">{label}</p>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-600">
          {icon}
        </span>
      </div>
      <p className="mt-2 text-[1.625rem] font-extrabold tracking-tight text-slate-900">{value}</p>
      <p className="text-xs text-slate-500">{note}</p>
    </div>
  );
}
