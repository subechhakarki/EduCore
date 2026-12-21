import Button from "../ui/Button";
import { featuredSeries } from "../../data/courses";
import banner from "../../assets/series-banner.jpg";

export default function FeaturedSeries() {
  return (
    <article className="w-full max-w-[30.625rem] overflow-hidden rounded-lg border-t-4 border-brand-600 bg-white text-slate-900 shadow-2xl lg:justify-self-end">
      <img
        src={banner}
        alt="Illustration of web design, coding and launching a website"
        className="h-[8.5rem] w-full object-cover"
      />
      <div className="p-5">
        <div className="flex items-center gap-2.5 text-[0.78125rem] text-slate-500">
          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
            Series
          </span>
          {featuredSeries.courses.length} courses
        </div>
        <h2 className="mt-2.5 text-lg font-bold">{featuredSeries.title}</h2>
        <ol className="mt-3.5 space-y-2.5">
          {featuredSeries.courses.map((course, index) => (
            <li key={course} className="flex items-center gap-3 text-sm">
              <span
                className={`grid h-[1.375rem] w-[1.375rem] place-items-center rounded-full text-xs font-bold ${
                  index === 0 ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600"
                }`}
              >
                {index + 1}
              </span>
              {course}
            </li>
          ))}
        </ol>
        <Button as="a" href="#courses" variant="outline" className="mt-5 w-full">
          View series
        </Button>
      </div>
    </article>
  );
}
