import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import Avatar from "../ui/Avatar";
import {
  BookIcon,
  ChevronDown,
  CloseIcon,
  GridIcon,
  LogoutIcon,
  MegaphoneIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
  UsersIcon,
} from "../ui/Icons";
import { useAuth } from "../../context/authContext";
import { useToast } from "../../context/toastContext";
import { ROLE_LABELS, dashboardPath, isStaff } from "../../utils/roles";
import { CATEGORIES } from "../../constants/courseOptions";

const exploreLinks = [
  ...CATEGORIES.map((c) => ({ label: c, to: `/courses?category=${c}` })),
  { label: "All courses", to: "/courses" },
];

// Searching sends the user to the course catalogue page
function NavSearch({ className = "", onDone }) {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const term = e.target.elements.q.value.trim();
    navigate(term ? `/courses?search=${encodeURIComponent(term)}` : "/courses");
    onDone?.();
  }

  return (
    <form role="search" className={`relative ${className}`} onSubmit={handleSubmit}>
      <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-500">
        <SearchIcon />
      </span>
      <label htmlFor="nav-search" className="sr-only">
        Search courses
      </label>
      <input
        id="nav-search"
        name="q"
        type="search"
        maxLength={100}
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
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const exploreRef = useRef(null);
  const userMenuRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  async function handleLogout() {
    setUserMenuOpen(false);
    setOpen(false);
    await logout();
    navigate("/login");
    toast.success("You are logged out");
  }

  // Close the Explore and user menus when clicking outside them
  useEffect(() => {
    function handleClick(e) {
      if (exploreRef.current && !exploreRef.current.contains(e.target)) {
        setExploreOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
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
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={() => setExploreOpen(false)}
                    className="block rounded-md px-3 py-2 text-slate-800 hover:bg-slate-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <NavSearch className="hidden max-w-md flex-1 md:block" />

        {user ? (
          <div className="ml-auto hidden items-center gap-3 md:flex">
            <Link
              to={dashboardPath(user.role)}
              className="text-sm font-semibold text-slate-700 hover:text-brand-600"
            >
              {user.role === "student" ? "My Learning" : "Dashboard"}
            </Link>
            <div ref={userMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-expanded={userMenuOpen}
                aria-label="Account menu"
                className="inline-flex items-center gap-1.5 rounded-full p-0.5 pr-1.5 hover:bg-slate-100"
              >
                <Avatar name={user.name} src={user.profile_picture} size="sm" />
                <ChevronDown />
              </button>
              {userMenuOpen && (
                <div className="absolute top-full right-0 mt-2 w-60 rounded-lg border border-slate-200 bg-white p-2 shadow-lg">
                  <div className="border-b border-slate-100 px-3 pt-1 pb-2.5">
                    <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
                    <p className="truncate text-xs text-slate-500">{user.email}</p>
                    <p className="mt-1 text-xs font-medium text-brand-600">
                      {ROLE_LABELS[user.role] ?? user.role}
                    </p>
                  </div>
                  <Link
                    to={dashboardPath(user.role)}
                    onClick={() => setUserMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    <GridIcon /> Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    <UserIcon /> My profile
                  </Link>
                  {isStaff(user) && (
                    <Link
                      to="/dashboard/courses"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      <BookIcon size={16} /> {user.role === "admin" ? "All courses" : "My courses"}
                    </Link>
                  )}
                  {user.role === "admin" && (
                    <Link
                      to="/dashboard/users"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      <UsersIcon size={16} /> Manage users
                    </Link>
                  )}
                  <Link
                    to="/dashboard/announcements"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    <MegaphoneIcon size={16} /> Announcements
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogoutIcon /> Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="ml-auto hidden items-center gap-3 md:flex">
            <Button as={Link} to="/login" variant="ghost">
              Log in
            </Button>
            <Button as={Link} to="/register">
              Join for free
            </Button>
          </div>
        )}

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
            <NavSearch className="mb-2" onDone={() => setOpen(false)} />
            {exploreLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            {user && (
              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-md border-t border-slate-200 px-3 py-3 font-semibold text-slate-800 hover:bg-slate-100"
              >
                <Avatar name={user.name} src={user.profile_picture} size="sm" /> My profile
              </Link>
            )}
            {user ? (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Button as={Link} to={dashboardPath(user.role)} onClick={() => setOpen(false)}>
                  Dashboard
                </Button>
                <Button variant="outline" onClick={handleLogout}>
                  Log out
                </Button>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Button as={Link} to="/login" variant="outline">
                  Log in
                </Button>
                <Button as={Link} to="/register">
                  Join for free
                </Button>
              </div>
            )}
          </Container>
        </div>
      )}
    </header>
  );
}
