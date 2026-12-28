import { about } from "@/content/about";

export function AboutSection() {
  const [first, ...rest] = about.bio;
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-14 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <h2 id="about-heading" className="text-3xl font-bold text-foreground sm:text-4xl">
          About
        </h2>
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
