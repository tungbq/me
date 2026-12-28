import type { Line } from "@/content/lines";

export function Stat({ label, value, line }: { label: string; value: number; line: Line }) {
  return (
    <div data-line={line} className="flex flex-col">
      <span className="font-display text-3xl font-bold text-line">{value.toLocaleString("en-US")}</span>
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}
