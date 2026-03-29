import Container from "./Container";

export default function Section({ id, title, subtitle, className = "", children }) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-14 sm:py-16 ${className}`}>
      {(title || subtitle) && (
        <Container>
          <div className="mb-8 sm:mb-10">
            {title ? <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2> : null}
            {subtitle ? <p className="mt-2 max-w-2xl text-sm text-slate-700 dark:text-slate-300">{subtitle}</p> : null}
          </div>
        </Container>
      )}
      {children}
    </section>
  );
}

