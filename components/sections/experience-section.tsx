import { Activity, Bot, Boxes, CloudUpload, GitMerge, Server, ShieldCheck, Workflow } from "lucide-react";
import { CareerTimeline } from "@/components/sections/career-timeline";
import { SelectedWork } from "@/components/sections/selected-work";
import { Section } from "@/components/ui/section";
import { experience } from "@/content/experience";

const ICONS = {
  cloud: CloudUpload,
  containers: Boxes,
  pipeline: Workflow,
  migration: GitMerge,
  observability: Activity,
  security: ShieldCheck,
  servers: Server,
  ai: Bot,
};

export function ExperienceSection() {
  return (
    <Section id="experience" headingId="experience-heading" heading={experience.heading} intro={experience.intro} tinted>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {experience.highlights.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.title} data-line={item.line} className="rounded-lg bg-background p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-line text-on-line">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="text-xl font-semibold leading-tight text-foreground">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </li>
          );
        })}
      </ul>
      <SelectedWork />
      <h3 className="mt-14 text-2xl font-bold text-foreground">{experience.timelineHeading}</h3>
      <CareerTimeline />
    </Section>
  );
}
