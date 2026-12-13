import type { ReactNode } from "react";

export function SectionHeader({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="mb-8 flex items-baseline justify-between gap-6">
      <h2 className="text-lg font-semibold tracking-tight text-fg">{title}</h2>
      {aside && <div className="text-sm text-fg-faint">{aside}</div>}
    </div>
  );
}
