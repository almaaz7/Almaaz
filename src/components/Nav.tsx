"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#work", id: "work", label: "WORK" },
  { href: "#stack", id: "stack", label: "STACK" },
  { href: "#experience", id: "experience", label: "EXPERIENCE" },
  { href: "#contact", id: "contact", label: "CONTACT" },
];

const RESUMES = [
  {
    href: "/resume-node.pdf",
    label: "RESUME.NODE",
    sub: "Node.js / Next.js / TypeScript",
    accent: "text-primary",
  },
  {
    href: "/resume-java.pdf",
    label: "RESUME.JAVA",
    sub: "Spring Boot / Microservices",
    accent: "text-secondary",
  },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [active, setActive] = useState("work");
  const resumeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        resumeOpen &&
        resumeRef.current &&
        !resumeRef.current.contains(e.target as Node)
      ) {
        setResumeOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [resumeOpen]);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="bg-surface/60 backdrop-blur-2xl top-0 sticky z-50 border-b border-primary/10">
      <nav className="flex justify-between items-center h-16 md:h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-3">
        <a
          href="#"
          className="font-headline-md text-base sm:text-lg md:text-xl font-black tracking-tighter flex items-center gap-1 group cursor-pointer whitespace-nowrap"
          aria-label="Almaaz Ahmed"
        >
          <span className="text-white">ALMAAZ</span>
          <span className="text-primary neon-glow-primary">AHMED</span>
          <span className="text-primary opacity-80">.</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-8 lg:gap-10 items-center">
          {LINKS.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setActive(l.id)}
                className={`font-label-caps text-label-caps transition-colors border-b-2 ${
                  isActive
                    ? "text-primary border-primary"
                    : "text-on-surface-variant border-transparent hover:text-primary hover:border-primary/40"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-3 md:gap-5">
          <div className="hidden md:flex gap-4">
            <a
              className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors text-xl"
              href="https://github.com/almaaz7"
              aria-label="GitHub"
            >
              terminal
            </a>
            <a
              className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors text-xl"
              href="https://linkedin.com/in/almaazahmed"
              aria-label="LinkedIn"
            >
              code
            </a>
          </div>

          {/* Resume dropdown (desktop only) */}
          <div ref={resumeRef} className="hidden md:block relative">
            <button
              type="button"
              onClick={() => setResumeOpen((v) => !v)}
              aria-expanded={resumeOpen}
              aria-haspopup="true"
              className="bg-primary text-on-primary px-4 lg:px-5 py-2 rounded-lg font-label-caps text-[10px] font-bold hover:brightness-125 transition-all duration-300 active:scale-95 shadow-lg shadow-primary/30 flex items-center gap-1.5 whitespace-nowrap"
            >
              RESUME
              <span
                className={`material-symbols-outlined text-base transition-transform ${
                  resumeOpen ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>
            {resumeOpen && (
              <div
                className="absolute right-0 mt-2 w-64 rounded-xl border border-primary/20 bg-surface-container-low/95 backdrop-blur-xl shadow-2xl shadow-primary/20 p-2 z-50"
                role="menu"
              >
                {RESUMES.map((r) => (
                  <a
                    key={r.href}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setResumeOpen(false)}
                    className="flex flex-col gap-0.5 px-3 py-2.5 rounded-lg hover:bg-primary/10 transition-colors group"
                    role="menuitem"
                  >
                    <span
                      className={`font-label-caps text-[11px] font-bold tracking-[0.15em] ${r.accent}`}
                    >
                      {r.label}
                    </span>
                    <span className="text-[11px] text-on-surface-variant group-hover:text-on-surface">
                      {r.sub}
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-primary/20 text-primary hover:bg-primary/10 transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="material-symbols-outlined text-xl">
              {open ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-primary/10 bg-surface-container-low/95 backdrop-blur-xl">
          <div className="px-margin-mobile py-5 flex flex-col gap-4 max-w-container-max mx-auto">
            {LINKS.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => {
                    setActive(l.id);
                    setOpen(false);
                  }}
                  className={`font-label-caps text-label-caps transition-colors py-1 flex items-center gap-3 ${
                    isActive
                      ? "text-primary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  <span
                    className={`inline-block h-1 transition-all ${
                      isActive ? "w-4 bg-primary" : "w-0 bg-transparent"
                    }`}
                  />
                  {l.label}
                </a>
              );
            })}
            <div className="pt-3 border-t border-white/5 flex flex-col gap-2">
              {RESUMES.map((r) => (
                <a
                  key={r.href}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-primary/20 hover:bg-primary/10 transition-colors"
                >
                  <span
                    className={`font-label-caps text-[11px] font-bold tracking-[0.15em] ${r.accent}`}
                  >
                    {r.label}
                  </span>
                  <span className="material-symbols-outlined text-base text-on-surface-variant">
                    download
                  </span>
                </a>
              ))}
            </div>
            <div className="flex gap-5 pt-2">
              <a
                className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors text-xl"
                href="https://github.com/almaaz7"
                aria-label="GitHub"
              >
                terminal
              </a>
              <a
                className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors text-xl"
                href="https://linkedin.com/in/almaazahmed"
                aria-label="LinkedIn"
              >
                code
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
