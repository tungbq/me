import type { ReactNode } from "react";

/** A page section with the shared width, spacing and heading. */
export function Section({
  id,
  headingId,
  heading,
  intro,
  tinted = false,
  followsPlain = false,
  children,
}: {
  id?: string;
  headingId: string;
  heading: string;
  intro?: string;
  tinted?: boolean;
  /** The section above has the same background, so one gap between them is enough */
  followsPlain?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={headingId} className={tinted ? "bg-surface" : undefined}>
      <div className={`mx-auto max-w-6xl px-6 pb-14 sm:pb-20 ${followsPlain ? "" : "pt-14 sm:pt-20"}`}>
        <h2 id={headingId} className="text-3xl font-bold text-foreground sm:text-4xl">
          {heading}
        </h2>
        {intro ? <p className="mt-3 max-w-2xl text-muted">{intro}</p> : null}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
