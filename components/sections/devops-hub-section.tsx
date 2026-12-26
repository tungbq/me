import { devopsHub } from "@/content/devops-hub";

export function DevopsHubSection() {
  return (
    <section id="devops-hub" className="mx-auto max-w-5xl px-6 pt-8 pb-12">
      <p className="text-muted">
        {devopsHub.description}{" "}
        <a
          href={devopsHub.links.home}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent underline underline-offset-4"
        >
          {devopsHub.title}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </p>
    </section>
  );
}
