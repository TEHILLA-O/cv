"use client";

import { useState, useEffect } from "react";

const SECTION_IDS = ["hero", "projects", "case-study", "experience", "skills", "education", "contact"] as const;
const TOP_THRESHOLD = 80;

function navLabel(id: string): string {
  if (id === "case-study") return "Case study";
  return id.charAt(0).toUpperCase() + id.slice(1);
}

interface NavProps {
  cvUrl: string;
}

export function Nav({ cvUrl }: NavProps) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < TOP_THRESHOLD);
    setAtTop(window.scrollY < TOP_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass =
    "capitalize text-[var(--color-text-muted)] transition-colors duration-200 hover:text-[var(--color-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]";
  const cvClass =
    "rounded-full bg-[var(--color-accent)] px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-[var(--color-accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]";

  const links = (
    <>
      {SECTION_IDS.map((id) => (
        <a key={id} href={`#${id}`} className={linkClass}>
          {navLabel(id)}
        </a>
      ))}
      <a
        href={cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={atTop ? `ml-2 ${cvClass}` : cvClass}
      >
        Download CV
      </a>
    </>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        atTop ? "pt-0" : "pt-6"
      }`}
      aria-label="Main"
    >
      <div
        className={`mx-auto flex flex-wrap items-center justify-center bg-[var(--color-bg)]/90 text-sm backdrop-blur-xl transition-all duration-500 ease-out ${
          atTop
            ? "max-w-3xl gap-3 rounded-none border-b border-[var(--color-border)] px-6 py-4 shadow-sm"
            : "w-max gap-2 rounded-full border border-[var(--color-border)] px-4 py-2.5 shadow-lg"
        }`}
      >
        {links}
      </div>
    </nav>
  );
}
