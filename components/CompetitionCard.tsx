import { PhotoStrip } from "@/components/PhotoStrip";
import type { Competition } from "@/lib/types";

export function CompetitionCard({ item }: { item: Competition }) {
  return (
    <article id={item.id} className="scroll-mt-6 border-t border-line py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-sm font-medium text-accent">{item.award}</p>
        <p className="text-sm text-fg-faint">{item.period}</p>
      </div>

      <h2 className="mt-2 text-xl font-semibold tracking-tight text-fg sm:text-2xl">{item.title}</h2>
      <p className="mt-1 text-sm text-fg-faint">
        {item.event} · {item.organizer}
      </p>
      <p className="mt-1 text-sm text-fg-faint">
        Team {item.teamName}: {item.teammates.join(", ")}
      </p>

      <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-fg-dim">{item.description}</p>

      {item.metrics.length > 0 && (
        <table className="mt-6 text-sm">
          <tbody>
            {item.metrics.map((metric) => (
              <tr key={metric} className="border-b border-line last:border-b-0">
                <td className="py-1.5 pr-8 font-mono tabular-nums text-fg">{metric}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {item.highlights.length > 0 && (
        <ul className="mt-6 max-w-3xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-fg-dim marker:text-fg-faint">
          {item.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {item.images.length > 0 && (
        <div className="mt-6 max-w-3xl">
          <PhotoStrip images={item.images} caption={`${item.event}, Team ${item.teamName}`} />
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-sm">
        <a href={item.repo} target="_blank" rel="noreferrer" className="link font-medium text-fg">
          Repository
        </a>
        {item.skills.length > 0 && <span className="text-fg-faint">{item.skills.join(", ")}</span>}
      </div>
    </article>
  );
}
