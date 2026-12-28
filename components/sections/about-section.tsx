import { Award } from "lucide-react";
import { about } from "@/content/about";
import { certifications } from "@/content/certifications";

export function AboutSection() {
  const [first, ...rest] = about.bio;
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <div>
          <h2 id="about-heading" className="text-3xl font-bold text-foreground sm:text-4xl">
            About
          </h2>
          <h3 className="mt-6 text-lg font-semibold text-foreground">{certifications.heading}</h3>
          <ul data-line="cloud" className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {certifications.items.map((item) => (
              <li key={item.code}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:border-line hover:bg-line/5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-line text-on-line">
                    <Award aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-semibold leading-tight text-foreground">{item.name}</span>
                    <span className="mt-0.5 block text-sm text-muted">
                      {item.issuer} · {item.code}
                    </span>
                    <span className="sr-only"> (opens in new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex max-w-2xl flex-col gap-4 leading-relaxed text-muted">
          <p className="text-xl leading-relaxed text-foreground">{first}</p>
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
