import { ArrowUpRight } from "lucide-react";
import { liveSites } from "@/content/live-sites";

// A slim row on purpose: it points to the sites without taking over the page.
export function LiveSitesSection() {
  return (
    <section id="sites" aria-labelledby="sites-heading" className="mx-auto max-w-6xl px-6 pb-6">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h2 id="sites-heading" className="text-xl font-bold text-foreground">
          {liveSites.heading}
        </h2>
        <p className="text-sm text-muted">{liveSites.intro}</p>
      </div>
      <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {liveSites.sites.map((site) => (
          <li key={site.url} data-line={site.line} className="sm:flex-auto">
            <a
              href={site.url}
              title={site.description}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-11 items-center justify-between gap-x-3 rounded-md bg-fill px-3.5 py-2 text-white transition-colors hover:bg-fill/85"
            >
              <span className="flex flex-1 items-baseline justify-between gap-x-3 sm:flex-col">
                <span className="font-display font-semibold">{site.name}</span>
                <span className="text-xs">{site.host}</span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
