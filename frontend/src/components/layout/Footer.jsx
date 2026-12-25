import { Link } from "react-router-dom";
import Container from "./Container";
import Logo from "../ui/Logo";

const year = new Date().getFullYear();

const columns = [
  {
    title: "Learn",
    links: [
      { label: "Course catalogue", to: "/courses" },
      { label: "Course series", href: "/#courses" },
      { label: "My learning", to: "/dashboard" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Programming", to: "/courses?category=Programming" },
      { label: "Design", to: "/courses?category=Design" },
      { label: "Business", to: "/courses?category=Business" },
    ],
  },
  {
    title: "Certificates",
    links: [
      { label: "Verify a certificate", to: "/login" },
      { label: "My certificates", to: "/login" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pt-12">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-64 text-sm text-slate-600">
              Structured courses, guided series and verifiable certificates — learning
              that keeps track of where you left off.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-bold text-slate-900">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className="text-sm text-slate-600 hover:text-brand-600">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="text-sm text-slate-600 hover:text-brand-600">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-2 border-t border-slate-200 py-5 text-[0.8125rem] text-slate-500 sm:flex-row sm:justify-between">
          <p>&copy; {year} EduCore. All rights reserved.</p>
          <Link to="/terms" className="hover:text-brand-600">
            Terms and Conditions
          </Link>
        </div>
      </Container>
    </footer>
  );
}
