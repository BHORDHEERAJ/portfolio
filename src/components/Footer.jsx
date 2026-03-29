import Container from "./Container";

export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/80 py-10 dark:border-white/10">
      <Container className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          © {year} {name}. All rights reserved.
        </p>
        <a
          href="#home"
          className="text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:underline dark:text-white"
        >
          Back to top
        </a>
      </Container>
    </footer>
  );
}

