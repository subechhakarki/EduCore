import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Container from "../../components/layout/Container";
import CourseTile from "../../components/courses/CourseTile";
import Alert from "../../components/ui/Alert";
import Skeleton from "../../components/ui/Skeleton";
import Button from "../../components/ui/Button";
import { SearchIcon } from "../../components/ui/Icons";
import { getCourses } from "../../api/coursesApi";
import { CATEGORIES } from "../../constants/courseOptions";
import pattern from "../../assets/pattern-blue.svg";

// /courses: every published course from the backend.
// The search and category live in the URL (?search=js&category=Design)
// so the navbar search and Explore menu can link straight here.
export default function CourseCatalog() {
  const [params, setParams] = useSearchParams();
  const search = params.get("search") ?? "";
  const category = params.get("category") ?? "";

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getCourses({ search, category })
      .then((data) => {
        if (!cancelled) {
          setCourses(data.courses);
          setError("");
        }
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [search, category]);

  function updateParams(next) {
    const merged = { search, category, ...next };
    setParams(Object.fromEntries(Object.entries(merged).filter(([, v]) => v)));
  }

  function handleSearch(e) {
    e.preventDefault();
    updateParams({ search: e.target.elements.q.value.trim() });
  }

  function clearAll() {
    setParams({});
  }

  const label = `${courses.length} ${courses.length === 1 ? "course" : "courses"}`;

  return (
    <>
      <section
        className="bg-brand-900 bg-cover bg-center text-white"
        style={{ backgroundImage: `url("${pattern}")` }}
      >
        <Container className="py-10 sm:py-12">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Course catalogue</h1>
          <p className="mt-2 max-w-xl text-white/85">
            Every published EduCore course, taught by our instructors.
          </p>
          <form
            role="search"
            onSubmit={handleSearch}
            className="mt-6 flex max-w-[33.125rem] items-center rounded-lg bg-white p-1.5 shadow-xl"
          >
            <span className="mx-3 text-slate-500">
              <SearchIcon size={18} />
            </span>
            <label htmlFor="catalog-search" className="sr-only">
              Search courses
            </label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Search by title, topic or teacher"
              maxLength={100}
              name="q"
              key={search}
              defaultValue={search}
              className="h-10 min-w-0 flex-1 bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
            />
            <Button type="submit" className="h-10">
              Search
            </Button>
          </form>
        </Container>
      </section>

      <section className="bg-[#ebecf1] pt-8 pb-16">
        <Container>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-sm text-slate-600" aria-live="polite">
              {loading ? "Loading courses…" : `Showing ${label}`}
              {search && ` for “${search}”`}
              {category && ` in ${category}`}
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {["", ...CATEGORIES].map((value) => {
                const active = category === value;
                return (
                  <button
                    key={value || "all"}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateParams({ category: value })}
                    className={`h-9 rounded-md border px-3 text-sm font-semibold transition-colors ${
                      active
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-brand-600 hover:text-brand-600"
                    }`}
                  >
                    {value || "All"}
                  </button>
                );
              })}
            </div>
          </div>

          <Alert>{error}</Alert>

          {loading && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="overflow-hidden rounded-lg bg-white shadow-sm">
                  <Skeleton className="aspect-video rounded-none" />
                  <div className="space-y-2.5 p-3.5">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && !error && courses.length === 0 && (
            <div className="rounded-lg bg-white px-6 py-12 text-center">
              <h2 className="text-lg font-bold">No courses found</h2>
              <p className="mt-1.5 mb-4 text-slate-600">
                Try a different search or category.
              </p>
              <Button variant="outline" onClick={clearAll}>
                Show all courses
              </Button>
            </div>
          )}

          {courses.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {courses.map((course) => (
                <CourseTile key={course.id} course={course} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
