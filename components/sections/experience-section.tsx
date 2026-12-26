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
    </section>
  );
}
