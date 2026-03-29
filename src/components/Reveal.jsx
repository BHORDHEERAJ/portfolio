import useInView from "../hooks/useInView";
import { useMemo } from "react";

export default function Reveal({ children, className = "", delayMs = 0 }) {
  const options = useMemo(() => ({ threshold: 0.15, rootMargin: "0px 0px -10% 0px" }), []);
  const { ref, inView } = useInView(options);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={[
        "transform-gpu transition-all duration-700 motion-reduce:transition-none motion-reduce:transform-none",
        inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
