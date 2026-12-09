import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import { ChevronDown, CloseIcon, MenuIcon, SearchIcon } from "../ui/Icons";

const categories = ["Programming", "Design", "Business"];

function NavSearch({ className = "" }) {
  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(e) => e.preventDefault()}
    >
      <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500">
        <SearchIcon />
      </span>
      <label htmlFor="nav-search" className="sr-only">
        Search courses
      </label>
      <input
        id="nav-search"
        type="search"
        placeholder="What do you want to learn?"
        className="h-9 w-full rounded-full border border-slate-300 bg-white pr-4 pl-10 text-sm
outline-none focus:border-brand-600 focus:ring-3 focus:ring-brand-600/15"
      />
    </form>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef(null);

  // Close the Explore menu when clicking outside it
  useEffect(() => {
    function handleClick(e) {
      if (exploreRef.current && !exploreRef.current.contains(e.target)) {
        setExploreOpen(false);
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center gap-6">
        <Logo />

        <div ref={exploreRef} className="relative hidden md:block">
          <button
            type="button"
            onClick={() => setExploreOpen(!exploreOpen)}
            aria-expanded={exploreOpen}
            className="inline-flex items-center gap-1.5 py-2 font-semibold text-brand-600"
          >
            Explore
            <span className={`transition-transform ${exploreOpen ? "rotate-180" : ""}`}>
              <ChevronDown />
            </span>
          </button>
          {exploreOpen && (
            <ul className="absolute top-full left-0 mt-2 min-w-52 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
              {[...categories, "All courses"].map((item) => (
                <li key={item}>
                  <a
                    href="/#courses"
                    onClick={() => setExploreOpen(false)}
                    className="block rounded-md px-3 py-2 text-slate-800 hover:bg-slate-100"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <NavSearch className="hidden max-w-md flex-1 md:block" />

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <Button as={Link} to="/login" variant="ghost">
            Log in
          </Button>
          <Button as={Link} to="/register">
            Join for free
          </Button>
        </div>

        <button
          type="button"
          className="ml-auto grid h-10 w-10 place-items-center rounded-md border border-slate-300
text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            <NavSearch className="mb-2" />
            {categories.map((item) => (
              <a
                key={item}
                href="/#courses"
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-slate-700 hover:bg-slate-100"
              >
                {item}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button as={Link} to="/login" variant="outline">
                Log in
              </Button>
              <Button as={Link} to="/register">
                Join for free
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
