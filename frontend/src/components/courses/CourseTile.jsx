import { Link } from "react-router-dom";
import Card from "../ui/Card";
import { courseImage } from "../../utils/courseImage";

// Course card for the catalogue page. Same look as the home page CourseCard,
// but it uses a course from the backend and opens its details page.
export default function CourseTile({ course }) {
  return (
    <Card className="relative flex flex-col transition hover:-translate-y-0.5 hover:shadow-md">
      <img src={courseImage(course)} alt="" className="aspect-video w-full object-cover" />
      <div className="flex flex-1 flex-col px-3.5 pt-3 pb-3.5">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
            {course.category}
          </span>
        </div>

        <h3 className="mt-2.5 text-base leading-snug font-bold">
          {/* the ::after makes the whole card clickable */}
          <Link to={`/courses/${course.id}`} className="after:absolute after:inset-0">
            {course.title}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-slate-600">{course.instructor_name}</p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs whitespace-nowrap text-slate-500">
          <span>{course.level}</span>
          <span>{course.total_seats} seats</span>
        </div>
      </div>
    </Card>
  );
}
