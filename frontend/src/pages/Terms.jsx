import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import { effectiveDate, sections } from "../data/terms";

export default function Terms() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Highlight the section you are reading in the side menu
  useEffect(() => {
    function onScroll() {
      let current = sections[0].id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 160) current = section.id;
      }
      setActive(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Container className="grid gap-10 py-12 md:grid-cols-[13.75rem_1fr] md:gap-16">
      {/* Side menu */}
      <nav aria-label="Terms sections" className="hidden md:block">
        <ul className="sticky top-24 space-y-4 border-r border-slate-200 pr-6">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={active === section.id ? "text-brand-600" : "text-slate-800 hover:text-brand-600"}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Content */}
      <article className="max-w-2xl">
        <p className="text-sm font-medium tracking-wider text-slate-600 uppercase">
          EduCore Terms and Conditions
        </p>
        <p className="mt-3 text-slate-800">Effective {effectiveDate}</p>

        {sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
            <h2 className="text-2xl text-slate-800">{section.title}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="mt-3 leading-7 text-slate-700">
                {text}
              </p>
            ))}
          </section>
        ))}
      </article>
    </Container>
  );
}
