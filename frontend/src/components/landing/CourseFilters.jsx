// Sidebar with checkbox filters. `filters` is { category: [], series: [], availability: [] }
export default function CourseFilters({ groups, filters, onToggle, onClear }) {
  return (
    <aside aria-label="Course filters">
      {groups.map((group) => (
        <fieldset key={group.key} className="mb-5 border-b border-slate-300 pb-5">
          <legend className="mb-2.5 text-sm font-bold">{group.title}</legend>
          {group.options.map((option) => (
            <label
              key={option.value}
              className="grid cursor-pointer grid-cols-[16px_1fr_auto] items-start gap-2.5 py-1 text-sm text-slate-600"
            >
              <input
                type="checkbox"
                checked={filters[group.key].includes(option.value)}
                onChange={() => onToggle(group.key, option.value)}
                className="mt-0.5 h-4 w-4 cursor-pointer accent-brand-600"
              />
              <span>{option.label}</span>
              <span className="text-xs text-slate-400">{option.count}</span>
            </label>
          ))}
        </fieldset>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="text-sm font-semibold text-brand-600 hover:underline"
      >
        Clear all filters
      </button>
    </aside>
  );
}
