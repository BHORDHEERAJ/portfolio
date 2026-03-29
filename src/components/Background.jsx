export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.35] dark:opacity-[0.12]" />

      <div className="absolute -top-48 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-400/30 via-blue-500/25 to-fuchsia-500/25 blur-3xl dark:from-cyan-400/15 dark:via-blue-500/12 dark:to-fuchsia-500/12" />
      <div className="absolute -bottom-56 -left-40 h-[520px] w-[520px] animate-blob rounded-full bg-gradient-to-tr from-fuchsia-500/25 via-blue-500/20 to-cyan-400/20 blur-3xl [animation-delay:1.2s] motion-reduce:animate-none dark:from-fuchsia-500/12 dark:via-blue-500/10 dark:to-cyan-400/10" />
      <div className="absolute -bottom-64 -right-48 h-[520px] w-[520px] animate-blob rounded-full bg-gradient-to-tr from-blue-500/25 via-cyan-400/20 to-emerald-400/20 blur-3xl [animation-delay:2.4s] motion-reduce:animate-none dark:from-blue-500/12 dark:via-blue-500/10 dark:to-emerald-400/10" />
    </div>
  );
}
