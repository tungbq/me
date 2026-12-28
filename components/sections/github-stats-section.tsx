import type { Line } from "@/content/lines";
import { sections } from "@/content/sections";
import type { Project } from "@/types/github";

const BAR_LINES: Line[] = ["scripting", "iac", "cloud", "security", "cicd"];

function topLanguages(projects: Project[], limit: number) {
  const counts = new Map<string, number>();
  for (const project of projects) {
    const lang = project.stats.language;
    if (!lang) continue;
    counts.set(lang, (counts.get(lang) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
}

export function GithubStatsSection({ projects }: { projects: Project[] }) {
  const languages = topLanguages(projects, BAR_LINES.length);
  if (languages.length === 0) return null;

  return (
    <section aria-labelledby="github-stats-heading" className="mx-auto max-w-6xl px-6 pb-14 sm:pb-20">
      <h2 id="github-stats-heading" className="text-2xl font-bold text-foreground">
        {sections.languages.heading}
      </h2>
      <p className="mt-2 max-w-2xl text-muted">{sections.languages.intro}</p>
      <div aria-hidden="true" className="mt-6 flex h-5 gap-1 overflow-hidden rounded-md">
        {languages.map(([language, count], index) => (
          <div key={language} data-line={BAR_LINES[index]} className="bg-line" style={{ flexGrow: count, flexBasis: 0 }} />
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-sm">
        {languages.map(([language, count], index) => (
          <li key={language} data-line={BAR_LINES[index]} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-sm bg-line" />
            <span className="font-medium text-foreground">{language}</span>
            <span className="text-muted">
              {count} project{count === 1 ? "" : "s"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
