import { ArrowUpRight } from "lucide-react";
import { apps } from "@/content/apps";

export function AppsSection() {
  return (
    <section id="apps" aria-labelledby="apps-heading" className="mx-auto max-w-5xl px-6 pt-4 pb-4">
      <h2 id="apps-heading" className="text-2xl font-semibold text-foreground">
        {apps.heading}
      </h2>
      <p className="mt-2 max-w-2xl text-muted">{apps.intro}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {apps.items.map((app) => (
          <li key={app.name} className="rounded-xl border border-border bg-surface p-6">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-lg font-semibold text-accent-2 hover:underline"
            >
              {app.name}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <p className="mt-2 text-muted">{app.blurb}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
