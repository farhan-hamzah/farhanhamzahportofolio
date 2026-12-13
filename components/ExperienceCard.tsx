import { PhotoStrip } from "@/components/PhotoStrip";
import type { Experience } from "@/lib/types";

export function ExperienceCard({ item, isActive = false }: { item: Experience; isActive?: boolean }) {
  return (
    <article className="grid gap-3 border-t border-line py-10 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <p className="text-sm text-fg-faint">
        {item.period}
        {isActive && <span className="mt-0.5 block font-medium text-accent">Current</span>}
      </p>

      <div className="min-w-0">
        <h2 className="text-lg font-semibold tracking-tight text-fg">{item.role}</h2>
        <p className="mt-0.5 text-sm text-fg-dim">{item.org}</p>

        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-fg-dim">{item.description}</p>

        {item.highlights && item.highlights.length > 0 && (
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-fg-dim marker:text-fg-faint">
            {item.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        {item.skills && item.skills.length > 0 && (
          <p className="mt-4 text-sm text-fg-faint">{item.skills.join(", ")}</p>
        )}

        {item.images && item.images.length > 0 && (
          <div className="mt-5 max-w-xl">
            <PhotoStrip
              images={item.images}
              caption={item.org}
              max={3}
              // Satu gambar biasanya dokumen (sertifikat/surat): pakai rasio lebar supaya tidak terpotong.
              aspect={item.images.length === 1 ? "aspect-[4/3]" : "aspect-square"}
            />
          </div>
        )}
      </div>
    </article>
  );
}
