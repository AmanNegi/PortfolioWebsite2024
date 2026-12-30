"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface SectionNavProps {
  sections: readonly { id: string; label: string }[];
}

export function SectionNav({ sections }: SectionNavProps) {
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const updateActive = () => {
      const { scrollHeight } = document.documentElement;
      const isAtBottom =
        window.innerHeight + window.scrollY >= scrollHeight - 2;
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= window.innerHeight * 0.4;
      });
      const active = isAtBottom ? sections.at(-1) : passed.at(-1);
      setActiveId((active ?? sections[0]).id);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sections]);

  return (
    <nav aria-label="Sections">
      <ul className="space-y-1 text-sm">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={activeId === id ? "true" : undefined}
              className={cn(
                "group flex items-center gap-3 py-1 text-muted-foreground transition-colors hover:text-foreground",
                activeId === id && "font-medium text-foreground",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "h-px w-5 bg-border transition-all duration-300 group-hover:w-8 group-hover:bg-foreground",
                  activeId === id && "w-8 bg-foreground",
                )}
              />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
