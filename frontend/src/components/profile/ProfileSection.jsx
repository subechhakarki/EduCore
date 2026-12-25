// One row of the My profile page: what it is on the left, the form on the
// right. On phones and tablets the form goes under the heading.
export default function ProfileSection({ title, text, children }) {
  return (
    <section className="grid gap-5 px-5 py-7 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12 lg:py-9">
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="mt-1 max-w-sm text-sm text-slate-600">{text}</p>
      </div>
      <div className="w-full max-w-xl">{children}</div>
    </section>
  );
}
