import { Star, GitFork, Users, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { categoryLine } from "@/content/lines";
import type { Project } from "@/types/github";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      data-line={categoryLine[project.category]}
      className="group relative flex h-full flex-col gap-3 rounded-lg border border-border p-5 transition-colors duration-200 hover:border-line hover:bg-line/5"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold text-foreground">
          <a
            href={project.stats.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            // The link covers the whole card, so it is easy to tap
            className="transition-colors after:absolute after:inset-0 after:rounded-lg group-hover:text-line"
          >
            {project.title}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </h3>
        <div className="flex items-center gap-1.5">
          {project.featured ? (
            <span
              title="Featured"
              className="inline-flex items-center rounded-full bg-line/10 p-1 text-line"
            >
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">Featured</span>
            </span>
          ) : null}
          <span className="rounded-md bg-line px-2.5 py-1 font-display text-sm font-semibold text-on-line">
            {project.category}
          </span>
        </div>
      </div>

      <p className="line-clamp-3 text-sm text-muted">{project.blurb}</p>

      {project.impact ? (
        <p className="text-sm font-medium text-line">{project.impact}</p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-4 border-t border-border pt-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1">
          <Star aria-hidden="true" className="h-3.5 w-3.5" />
          {project.stats.stars}
          <span className="sr-only"> stars</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <GitFork aria-hidden="true" className="h-3.5 w-3.5" />
          {project.stats.forks}
          <span className="sr-only"> forks</span>
        </span>
        {project.stats.contributors !== null ? (
          <span className="inline-flex items-center gap-1">
            <Users aria-hidden="true" className="h-3.5 w-3.5" />
            {project.stats.contributors}
            <span className="sr-only"> contributors</span>
          </span>
        ) : null}
        {project.stats.language ? <span>{project.stats.language}</span> : null}
      </div>
    </article>
  );
}
