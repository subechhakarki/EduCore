import { ChevronLeft, ChevronRight } from "./Icons";

// Page numbers around the current one, with gaps: 1 … 4 5 6 … 12
function pageList(page, totalPages) {
  const wanted = [1, page - 1, page, page + 1, totalPages];
  const pages = [...new Set(wanted)].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  return pages.flatMap((p, i) => (i > 0 && p - pages[i - 1] > 1 ? [`gap-${p}`, p] : [p]));
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const button =
    "grid h-8 min-w-8 place-items-center rounded-md px-2 text-[0.8125rem] font-semibold text-slate-600 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

  return (
    <nav aria-label="Pages" className="flex items-center gap-1">
      <button type="button" className={button} disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <ChevronLeft />
      </button>
      {pageList(page, totalPages).map((p) =>
        typeof p === "string" ? (
          <span key={p} className="px-1 text-slate-400">…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
            className={p === page ? `${button} bg-brand-600! text-white!` : button}
          >
            {p}
          </button>
        ),
      )}
      <button type="button" className={button} disabled={page === totalPages} onClick={() => onChange(page + 1)} aria-label="Next page">
        <ChevronRight />
      </button>
    </nav>
  );
}
