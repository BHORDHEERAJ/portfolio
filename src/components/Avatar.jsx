import { useMemo, useState } from "react";

function initialsFromName(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export default function Avatar({ src, name = "Developer", size = 112, className = "" }) {
  const [ok, setOk] = useState(true);
  const initials = useMemo(() => initialsFromName(name), [name]);

  const wrapperStyle = typeof size === "number" ? { width: size, height: size } : undefined;
  const sizeClass = typeof size === "string" ? size : "";

  return (
    <div
      className={[
        "relative inline-flex items-center justify-center overflow-hidden rounded-3xl",
        "bg-gradient-to-tr from-cyan-400 via-blue-500 to-fuchsia-500 p-[2px] shadow-glow",
        sizeClass,
        className,
      ].join(" ")}
      style={wrapperStyle}
      aria-label={`${name} photo`}
    >
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[22px] bg-white dark:bg-slate-950">
        {src && ok ? (
          <img
            src={src}
            alt={name}
            className="h-full w-full object-contain"
            loading="eager"
            onError={() => setOk(false)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-100">
            <span className="text-3xl font-semibold tracking-tight text-slate-600">{initials || "DB"}</span>
          </div>
        )}
      </div>
    </div>
  );
}
