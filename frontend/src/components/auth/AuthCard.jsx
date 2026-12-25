import Logo from "../ui/Logo";
import pattern from "../../assets/pattern-blue.svg";

// Split-screen layout for login and register: form on the left, blue panel on the right
export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen bg-white md:grid-cols-2">
      <div className="flex flex-col px-5 py-6 md:px-10">
        <div className="md:hidden">
          <Logo />
        </div>
        <div className="m-auto w-full max-w-[21rem] py-8">
          <h1 className="text-[1.3125rem] font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-1.5 mb-6 text-[0.84375rem] text-slate-600">{subtitle}</p>
          {children}
          {footer && (
            <p className="mt-5 text-center text-[0.84375rem] text-slate-600">{footer}</p>
          )}
        </div>
      </div>

      <aside
        className="hidden flex-col bg-brand-900 bg-cover bg-center px-10 py-10 text-white md:flex"
        style={{ backgroundImage: `url("${pattern}")` }}
      >
        <Logo light />
        <div className="my-auto max-w-[21.25rem]">
          <h2 className="text-[1.625rem] leading-tight font-extrabold tracking-tight">
            Pick up exactly
            <br />
            where you left off.
          </h2>
          <p className="mt-3 text-sm text-white/85">
            Your video position, notes and progress are saved every 10 seconds.
          </p>
          <div aria-hidden="true" className="mt-6 rounded-lg border border-white/10 bg-white/12 p-3.5 backdrop-blur-sm">
            <div className="flex justify-between text-[0.78125rem] font-semibold">
              <span>JavaScript Fundamentals</span>
              <span>67%</span>
            </div>
            <div className="my-2 h-1.5 overflow-hidden rounded-full bg-white/25">
              <div className="h-full w-[67%] rounded-full bg-white" />
            </div>
            <p className="text-[0.65625rem] text-white/75">Next: Loops · 11:48</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
