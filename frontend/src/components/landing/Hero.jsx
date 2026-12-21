import Container from "../layout/Container";
import Button from "../ui/Button";
import { ArrowRight, SearchIcon, SparkIcon } from "../ui/Icons";
import FeaturedSeries from "./FeaturedSeries";
import pattern from "../../assets/pattern-blue.svg";

const popular = ["JavaScript", "UI Design", "Analytics"];

export default function Hero({ onSearch }) {
  function handleSubmit(e) {
    e.preventDefault();
    onSearch(e.target.elements.q.value);
  }

  return (
    <section
      className="overflow-hidden bg-brand-900 bg-cover bg-center text-white"
      style={{ backgroundImage: `url("${pattern}")` }}
    >
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:min-h-[31.25rem] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="min-w-0">
          <a
            href="#courses"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10
px-3 py-1 text-[0.78125rem] font-medium hover:bg-white/20 max-w-full"
          >
            <SparkIcon />
            <span className="truncate">Featured series · Full-Stack Web Development</span>
            <ArrowRight />
          </a>

          <h1 className="mt-5 text-4xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl">
            Learn without limits,
            <br />
            one module at a time.
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
            Instructor-led courses with video lessons, graded assignments and
            certificates anyone can verify.
          </p>

          <form
            role="search"
            onSubmit={handleSubmit}
            className="mt-8 flex max-w-[33.125rem] items-center rounded-lg bg-white p-1.5 shadow-xl"
          >
            <span className="mx-3 text-slate-500">
              <SearchIcon size={18} />
            </span>
            <label htmlFor="hero-search" className="sr-only">
              Search courses
            </label>
            <input
              id="hero-search"
              name="q"
              type="search"
              placeholder="Search courses, e.g. JavaScript"
              className="h-11 min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400"
            />
            <Button type="submit" className="h-11 px-4 text-base sm:px-5">
              Search
            </Button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 text-white/85">Popular:</span>
            {popular.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onSearch(tag)}
                className="rounded-full bg-white/15 px-3 py-1 hover:bg-white/25"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <FeaturedSeries />
      </Container>
    </section>
  );
}
