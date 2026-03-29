import Container from "./Container";
import { useEffect, useState } from "react";

export default function Navbar({ sections, activeSection, name }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-slate-200/80 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/40">
        <Container className="flex h-16 items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">
            {name}
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {sections.map((s) => {
              const isActive = activeSection === s.id;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={[
                    "rounded-xl px-3 py-2 text-sm font-semibold transition",
                    isActive
                      ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10",
                  ].join(" ")}
                >
                  {s.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden rounded-xl border border-slate-200 bg-white/60 px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/20 sm:inline-flex"
            >
              Hire Me
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/60 px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:border-white/20 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              Menu
            </button>
          </div>
        </Container>
      </div>

      {open ? (
        <div className="md:hidden">
          <div
            className="fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-sm dark:bg-black/40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-16 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
            <Container className="py-3">
              <nav className="grid gap-1" aria-label="Mobile">
                {sections.map((s) => {
                  const isActive = activeSection === s.id;
                  return (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={() => setOpen(false)}
                      className={[
                        "rounded-xl px-3 py-2 text-sm font-semibold transition",
                        isActive
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                          : "text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10",
                      ].join(" ")}
                    >
                      {s.label}
                    </a>
                  );
                })}
              </nav>
            </Container>
          </div>
        </div>
      ) : null}
    </header>
  );
}
