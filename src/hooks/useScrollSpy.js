import { useEffect, useState } from "react";

export default function useScrollSpy(sectionIds, observerOptions = {}) {
  const [active, setActive] = useState(sectionIds[0] || "");

  useEffect(() => {
    if (!sectionIds || sectionIds.length === 0) return undefined;

    const nodes = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (a.boundingClientRect.top > b.boundingClientRect.top ? 1 : -1));

        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      { threshold: 0.2, ...observerOptions }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [sectionIds, observerOptions]);

  return active;
}

