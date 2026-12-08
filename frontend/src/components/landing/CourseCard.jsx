import { Link } from "react-router-dom";
import Card from "../ui/Card";
import { ClockIcon, LayersIcon, LockIcon } from "../ui/Icons";

export default function CourseCard({ course }) {
  const isFull = course.seatsLeft === 0;
  const isLow = !isFull && course.seatsLeft <= 3;

  return (
    <Card className="relative flex flex-col transition hover:-translate-y-0.5 hover:shadow-md">
      <img src={course.image} alt="" className="aspect-video w-full object-cover" />
      <div className="flex flex-1 flex-col px-3.5 pt-3 pb-3.5">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
            {course.category}
          </span>
          {course.part && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
              <LayersIcon />
              {course.part}
            </span>
          )}
        </div>

        <h3 className="mt-2.5 text-base leading-snug font-bold">
          {/* the ::after makes the whole card clickable */}
          <Link to="/login" className="after:absolute after:inset-0">
            {course.title}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-slate-600">{course.instructor}</p>

        {course.requires && (
          <p className="mt-2 flex items-center gap-1.5 border-t border-slate-100 pt-2 text-xs text-slate-500">
            <LockIcon />
            Requires {course.requires}
          </p>
        )}

        <div
          className={`mt-auto flex items-center justify-between gap-2 pt-2.5 text-xs whitespace-nowrap text-slate-500 ${
            course.requires ? "" : "mt-4 border-t border-slate-100"
          }`}
        >
          {isFull ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 font-semibold text-amber-800">
              <ClockIcon />
              Full · waitlist open
            </span>
          ) : (
            <span className={isLow ? "font-medium text-amber-700" : "text-slate-600"}>
              {course.seatsLeft} of {course.totalSeats} seats left
            </span>
          )}
          <span>
            {course.lessons} lessons · {course.duration}
          </span>
        </div>
      </div>
    </Card>
  );
}
