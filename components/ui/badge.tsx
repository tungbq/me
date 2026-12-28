import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md bg-surface px-2.5 py-1 text-xs text-foreground">
      {children}
    </span>
  );
}
