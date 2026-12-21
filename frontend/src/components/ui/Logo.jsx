import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";
import logoWhite from "../../assets/logo-white.svg";

// light = white version for the blue background
export default function Logo({ light = false }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 text-xl font-bold tracking-tight ${
        light ? "text-white" : "text-slate-900"
      }`}
    >
      <img src={light ? logoWhite : logo} alt="" className="h-[1.875rem] w-[1.875rem]" />
      <span>
        Edu<span className={light ? "" : "text-brand-600"}>Core</span>
      </span>
    </Link>
  );
}
