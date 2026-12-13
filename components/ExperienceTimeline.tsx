import { ExperienceCard } from "@/components/ExperienceCard";
import type { Experience } from "@/lib/types";

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <ol className="border-b border-line">
      {items.map((item) => (
        <li key={item.hash}>
          <ExperienceCard item={item} isActive={/present|sekarang/i.test(item.period)} />
        </li>
      ))}
    </ol>
  );
}
