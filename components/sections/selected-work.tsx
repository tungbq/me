import { ChevronDown } from "lucide-react";
import { selectedWork, type WorkItem } from "@/content/selected-work";

/** The steps of a project as stations: across on wide screens, down on phones. */
function Route({ steps }: { steps: string[] }) {
  return (
    <ol aria-label="How the work flowed" className="flex flex-col md:flex-row">
      {steps.map((step) => (
        <li
          key={step}
          className="group/step relative flex-1 pb-4 pl-8 text-sm font-medium leading-snug text-foreground last:pb-0 md:pb-0 md:pl-0 md:pr-3 md:pt-8"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[6px] top-2 w-1.5 bg-line group-last/step:hidden md:bottom-auto md:left-2 md:right-0 md:top-[6px] md:h-1.5 md:w-[calc(100%+2px)]"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 size-[18px] rounded-full border-4 border-foreground bg-background"
          />
          {step}
        </li>
      ))}
    </ol>
  );
}

function WorkRow({ item, open }: { item: WorkItem; open: boolean }) {
  return (
    // The shared name lets the browser keep only one project open at a time
    <details name="selected-work" open={open} data-line={item.line} className="group rounded-lg bg-background">
      <summary className="flex cursor-pointer list-none items-start gap-4 rounded-lg p-4 sm:px-5 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="mt-1 h-5 w-1.5 shrink-0 rounded-full bg-line" />
        <span className="min-w-0 flex-1">
          <span className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <span className="font-display text-xl font-semibold leading-tight text-foreground">{item.title}</span>
            <span className="shrink-0 text-sm font-medium text-line">{item.period}</span>
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-muted">{item.summary}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="mt-1 size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="px-4 pb-6 pt-2 sm:pl-[2.625rem] sm:pr-14">
        <Route steps={item.route} />
        <div className="mt-6 grid gap-5 md:grid-cols-[2fr_3fr] md:gap-10">
          <div>
            <h5 className="text-sm font-semibold text-foreground">Why it was needed</h5>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.need}</p>
          </div>
          <div>
            <h5 className="text-sm font-semibold text-foreground">What I did</h5>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm leading-relaxed text-muted marker:text-line">
              {item.did.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        </div>
        <ul aria-label="Tools" className="mt-5 flex flex-wrap gap-2">
          {item.tools.map((tool) => (
            <li key={tool} className="rounded-md bg-line/7 px-2.5 py-1 text-xs font-medium text-line">
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function SelectedWork() {
  return (
    <>
      <h3 className="mt-14 text-2xl font-bold text-foreground">{selectedWork.heading}</h3>
      <p className="mt-2 max-w-2xl text-muted">{selectedWork.intro}</p>
      {selectedWork.groups.map((group, groupIndex) => (
        <div key={group.label} className="mt-7">
          <h4 className="font-display text-lg font-semibold text-foreground">{group.label}</h4>
          <div className="mt-3 space-y-2">
            {group.items.map((item, itemIndex) => (
              <WorkRow key={item.title} item={item} open={groupIndex === 0 && itemIndex === 0} />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
