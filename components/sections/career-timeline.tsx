import { experience } from "@/content/experience";

// Drawn like a transit line: each job is a station, and the track after it has
// the color of the discipline the job was mostly about.
export function CareerTimeline() {
  return (
    <ol className="mt-6">
      {experience.timeline.map((job) => (
        <li
          key={`${job.period} ${job.focus}`}
          data-line={job.line}
          className="group relative pb-10 pl-10 last:pb-0 md:grid md:grid-cols-[8rem_1fr] md:gap-x-12 md:pl-0"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-3 w-2 bg-line group-last:rounded-b-full md:left-[calc(8rem+20px)]"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 top-0.5 size-[22px] rounded-full border-4 border-foreground bg-background md:left-[calc(8rem+13px)]"
          />
          <p className="font-display text-lg font-semibold text-line md:text-right">{job.period}</p>
          <div className="md:pl-4">
            <h4 className="font-display text-xl font-semibold text-foreground">{job.focus}</h4>
            <p className="mt-0.5 font-medium text-foreground">{job.role}</p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{job.summary}</p>
            <ul aria-label="Tools" className="mt-3 flex flex-wrap gap-2">
              {job.tools.map((tool) => (
                <li key={tool} className="rounded-md bg-background px-2.5 py-1 text-xs font-medium text-line">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
