export default function Timeline({ items }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5">
      <div className="space-y-8">
        {items.map((item) => (
          <div key={`${item.company}-${item.role}`} className="relative pl-6">
            <span className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full bg-cyan-500 shadow-sm" />
            <h3 className="text-lg font-semibold">{item.role}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {item.company} · {item.period}
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {item.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-slate-400 dark:bg-slate-500" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

