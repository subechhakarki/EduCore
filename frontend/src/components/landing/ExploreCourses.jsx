import { useState } from "react";
import Container from "../layout/Container";
import Button from "../ui/Button";
import CourseCard from "./CourseCard";
import CourseFilters from "./CourseFilters";
import { ChevronLeft, ChevronRight } from "../ui/Icons";
import { courses } from "../../data/courses";

const emptyFilters = { category: [], series: [], availability: [] };

const availabilityOf = (course) => (course.seatsLeft > 0 ? "Seats available" : "Waitlist only");

// Builds the filter options and their counts from the course list
function buildGroups() {
  const count = (fn, value) => courses.filter((c) => fn(c) === value).length;
  const options = (fn, values) =>
    values.map((value) => ({ value, label: value, count: count(fn, value) }));

  return [
    {
      key: "category",
      title: "Category",
      options: options((c) => c.category, ["Programming", "Design", "Business"]),
    },
    {
      key: "series",
      title: "Series",
      options: options((c) => c.series, ["Full-Stack Web Development", "Standalone courses"]),
    },
    {
      key: "availability",
      title: "Availability",
      options: options(availabilityOf, ["Seats available", "Waitlist only"]),
    },
  ];
}

const groups = buildGroups();

export default function ExploreCourses({ search, onClearSearch }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  function toggleFilter(key, value) {
    const current = filters[key];
    setFilters({
      ...filters,
      [key]: current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value],
    });
  }

  function clearAll() {
    setFilters(emptyFilters);
    onClearSearch();
  }

  const term = search.trim().toLowerCase();

  const visible = courses
    .filter((c) => !filters.category.length || filters.category.includes(c.category))
    .filter((c) => !filters.series.length || filters.series.includes(c.series))
    .filter((c) => !filters.availability.length || filters.availability.includes(availabilityOf(c)))
    .filter((c) =>
      term
        ? `${c.title} ${c.category} ${c.instructor}`.toLowerCase().includes(term)
        : true,
    )
    .sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "seats") return b.seatsLeft - a.seatsLeft;
      return a.id - b.id; // newest
    });

  const label = `${visible.length} ${visible.length === 1 ? "course" : "courses"}`;

  return (
    <section id="courses" className="scroll-mt-16 bg-[#ebecf1] pt-11 pb-18">
      <Container>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Explore courses</h2>
            <p className="mt-0.5 text-sm text-slate-600" aria-live="polite">
              Showing {label}
              {term && ` for “${search.trim()}”`}
            </p>
          </div>
          <div className="flex gap-2.5">
            <Button
              variant="outline"
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
              aria-expanded={showFilters}
            >
              Filters
            </Button>
            <label htmlFor="sort" className="sr-only">
              Sort courses
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-10 min-w-32 flex-1 cursor-pointer rounded-md border border-slate-300 bg-white px-3 text-sm sm:flex-none"
            >
              <option value="newest">Newest</option>
              <option value="title">Title (A–Z)</option>
              <option value="seats">Most seats left</option>
            </select>
          </div>
        </div>

        <div className="grid items-start gap-8 md:grid-cols-[13.75rem_1fr]">
          <div className={`${showFilters ? "block" : "hidden"} rounded-lg bg-white p-4 md:block md:bg-transparent md:p-0`}>
            <CourseFilters
              groups={groups}
              filters={filters}
              onToggle={toggleFilter}
              onClear={clearAll}
            />
          </div>

          <div>
            {visible.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-white px-6 py-12 text-center">
                <h3 className="text-lg font-bold">No courses match your filters</h3>
                <p className="mt-1.5 mb-4 text-slate-600">
                  Try a different search or clear the filters.
                </p>
                <Button variant="outline" onClick={clearAll}>
                  Clear all filters
                </Button>
              </div>
            )}

            <nav aria-label="Course pages" className="mt-8 flex items-center justify-center gap-3.5 text-slate-400">
              <button type="button" disabled aria-label="Previous page">
                <ChevronLeft />
              </button>
              <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-600 text-[0.8125rem] font-semibold text-white">
                1
              </span>
              <button type="button" disabled aria-label="Next page">
                <ChevronRight />
              </button>
            </nav>
          </div>
        </div>
      </Container>
    </section>
  );
}
