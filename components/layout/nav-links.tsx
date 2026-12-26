"use client";

import { useEffect, useState } from "react";

// Underlines the section being read. Without JavaScript these stay plain links.
export function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }
      },
      // A thin band in the upper part of the screen, so one section matches at a time
      { rootMargin: "-25% 0px -70% 0px" }
    );
    for (const link of links) {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [links]);

  return links.map((link) => {
    const current = active === link.href;
    return (
      <a
        key={link.href}
        href={link.href}
        aria-current={current ? "location" : undefined}
        className={`group relative py-2 text-sm transition-colors hover:text-foreground ${
          current ? "text-foreground" : "text-muted"
        }`}
      >
        {link.label}
        <span
          className={`absolute bottom-1 left-0 h-0.5 bg-accent-2 transition-all duration-200 group-hover:w-full ${
            current ? "w-full" : "w-0"
          }`}
        />
      </a>
    );
  });
}
