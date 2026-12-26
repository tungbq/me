import { ArrowUpRight } from "lucide-react";
import { liveSites } from "@/content/live-sites";

export function LiveSitesSection() {
  return (
    <section id="sites" aria-labelledby="sites-heading" className="mx-auto max-w-5xl px-6 pb-4">
      <h2 id="sites-heading" className="text-2xl font-semibold text-foreground">
        {liveSites.heading}
      </h2>
      <p className="mt-2 max-w-2xl text-muted">{liveSites.intro}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {liveSites.sites.map((site) => (
          <li key={site.url}>
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
            >
              <span className="flex items-center justify-between gap-2 font-medium text-foreground">
                {site.name}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-muted group-hover:text-accent" />
              </span>
              <span className="mt-1 text-sm text-accent">{site.host}</span>
              <span className="mt-2 text-sm leading-relaxed text-muted">{site.description}</span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
