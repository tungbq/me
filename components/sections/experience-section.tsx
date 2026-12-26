import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="mx-auto max-w-5xl px-6 pt-12 pb-4">
      <h2 id="experience-heading" className="text-2xl font-semibold text-foreground">
        {experience.heading}
      </h2>
      <p className="mt-1 text-accent-2">{experience.role}</p>
      <p className="mt-3 max-w-2xl text-muted">{experience.intro}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {experience.highlights.map((item) => (
          <li key={item.title} className="rounded-xl border border-border bg-surface p-5">
            <h3 className="font-medium text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
      <h3 className="mt-10 text-lg font-semibold text-foreground">{experience.timelineHeading}</h3>
      <ol className="mt-4 border-l border-border">
        {experience.timeline.map((job) => (
          <li key={`${job.period} ${job.focus}`} className="relative pb-7 pl-5 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-accent-2"
            />
            <p className="text-sm text-accent-2">{job.period}</p>
            <h4 className="mt-1 font-medium text-foreground">
              {job.role} · {job.focus}
            </h4>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{job.summary}</p>
            <ul aria-label="Tools" className="mt-2 flex flex-wrap gap-2">
              {job.tools.map((tool) => (
                <li key={tool} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
                  {tool}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
