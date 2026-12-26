"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { filterProjects, SORT_OPTIONS, type SortBy } from "@/lib/filter-projects";
import { ProjectCard } from "@/components/projects/project-card";
import { FilterButtonGroup } from "@/components/projects/filter-button-group";
import { TagCloud } from "@/components/projects/tag-cloud";
import type { Project } from "@/types/github";

const SORT_LABEL: Record<SortBy, string> = {
  default: "Default",
  updated: "Recently updated",
  stars: "Most stars",
  name: "Name (A–Z)",
};

// Two rows at the lg:grid-cols-3 breakpoint before the grid needs a
// "Show more" -- keeps the initial view scannable as the curated list grows.
const DEFAULT_VISIBLE_PROJECTS = 6;

export function ProjectsExplorer({
  projects,
  categories,
  languages,
  topics,
}: {
  projects: Project[];
  categories: string[];
  languages: string[];
  topics: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [language, setLanguage] = useState("All");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortBy>("default");
  const [expandedProjects, setExpandedProjects] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const fuse = useMemo(
    () =>
      new Fuse(projects, {
        keys: ["title", "blurb", "description", "tags", "repo"],
        threshold: 0.3,
      }),
    [projects]
  );

  const filtered = filterProjects({
    projects,
    query,
    category,
    language,
    topics: selectedTopics,
    sortBy,
    fuse,
  });

  const hasActiveFilter =
    query !== "" || category !== "All" || language !== "All" || selectedTopics.length > 0;

  const visibleProjects = expandedProjects
    ? filtered
    : filtered.slice(0, DEFAULT_VISIBLE_PROJECTS);
  const hiddenProjectCount = filtered.length - visibleProjects.length;

  function toggleTopic(topic: string) {
    setSelectedTopics((current) =>
      current.includes(topic) ? current.filter((t) => t !== topic) : [...current, topic]
    );
  }

  function clearAll() {
    setQuery("");
    setCategory("All");
    setLanguage("All");
    setSelectedTopics([]);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div>
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects by name, tag, or description…"
            className="w-full rounded-md border border-border bg-surface px-4 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent"
          />
        </div>

        {/* Phones start with the projects; the filters open on request */}
        <button
          type="button"
          aria-expanded={filtersOpen}
          aria-controls="project-filters"
          onClick={() => setFiltersOpen((open) => !open)}
          className="min-h-11 rounded-md border border-border px-4 text-sm font-medium text-foreground sm:hidden"
        >
          {filtersOpen ? "Hide filters" : "Filter projects"}
        </button>
        <div id="project-filters" className={`${filtersOpen ? "flex" : "hidden sm:flex"} flex-col gap-4`}>
          <FilterButtonGroup
            legend="Filter by category"
            options={categories}
            active={category}
            onChange={setCategory}
          />
          <FilterButtonGroup
            legend="Filter by language"
            options={languages}
            active={language}
            onChange={setLanguage}
          />
          <TagCloud
            legend="Filter by topic"
            options={topics}
            active={selectedTopics}
            onToggle={toggleTopic}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <p aria-live="polite">
            {filtered.length} project{filtered.length === 1 ? "" : "s"}
          </p>
          <div className="flex items-center gap-3">
            <label htmlFor="project-sort" className="sr-only">
              Sort projects
            </label>
            <select
              id="project-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortBy)}
              className="rounded-md border border-border bg-surface px-2 py-1 text-sm text-foreground"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  Sort: {SORT_LABEL[option]}
                </option>
              ))}
            </select>
            {hasActiveFilter ? (
              <button
                type="button"
                onClick={clearAll}
                className="text-accent hover:underline"
              >
                Clear all
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-border bg-surface p-6 text-center text-sm text-muted">
          No projects match these filters.{" "}
          <button type="button" onClick={clearAll} className="text-accent hover:underline">
            Clear filters
          </button>
        </p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.repo} project={project} />
            ))}
          </div>
          {!expandedProjects && hiddenProjectCount > 0 ? (
            <div className="flex justify-center">
              <button
                type="button"
                aria-expanded={false}
                onClick={() => setExpandedProjects(true)}
                className="rounded-md border border-accent/40 px-4 py-2 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent/10"
              >
                Show {hiddenProjectCount} more
              </button>
            </div>
          ) : null}
          {expandedProjects && filtered.length > DEFAULT_VISIBLE_PROJECTS ? (
            <div className="flex justify-center">
              <button
                type="button"
                aria-expanded={true}
                onClick={() => setExpandedProjects(false)}
                className="rounded-md border border-accent/40 px-4 py-2 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent/10"
              >
                Show less
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
