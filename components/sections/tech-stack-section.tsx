import { Section } from "@/components/ui/section";
import { sections } from "@/content/sections";
import { techStack } from "@/content/tech-stack";
import { getAllProjects } from "@/lib/projects";

function countProjects(tagMatch: string[]): number {
  if (tagMatch.length === 0) return 0;
  return getAllProjects().filter((project) =>
    tagMatch.every((tag) => project.tags.includes(tag))
  ).length;
}

export function TechStackSection() {
  return (
    <Section id="stack" headingId="stack-heading" heading={sections.stack.heading} intro={sections.stack.intro}>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {techStack.map((group) => (
          <div key={group.label} data-line={group.line} className="overflow-hidden rounded-lg bg-line/7">
            <h3 className="bg-line px-4 py-2 text-lg font-semibold text-on-line">{group.label}</h3>
            {/* Side by side on phones, so eight groups do not fill three screens */}
            <ul className="flex flex-wrap gap-x-5 px-4 py-2.5 sm:block sm:py-3">
              {group.items.map((item) => {
                const count = countProjects(item.tagMatch);
                return (
                  <li key={item.name} className="flex items-baseline justify-between gap-1.5 py-1 sm:gap-3 text-sm text-foreground">
                    {item.name}
                    {count > 0 ? (
                      <span className="shrink-0 text-xs font-semibold text-line">
                        {count} project{count === 1 ? "" : "s"}
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
