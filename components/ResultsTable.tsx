import Link from "next/link";
import type { Competition } from "@/lib/types";

/**
 * Tabel hasil kompetisi di homepage: penghargaan, masalah yang dipecahkan,
 * dan metrik utama. Judul data berformat "Nama: deskripsi masalah".
 */
export function ResultsTable({ items }: { items: Competition[] }) {
  return (
    <div className="border-y border-line">
      <div className="hidden grid-cols-[13rem_1fr_11rem] gap-6 border-b border-line py-2 text-xs text-fg-faint sm:grid">
        <span>Result</span>
        <span>Problem</span>
        <span className="text-right">Key metric</span>
      </div>
      <ul>
        {items.map((c) => {
          const [name, ...rest] = c.title.split(":");
          const problem = rest.join(":").trim() || c.title;
          return (
            <li key={c.id} className="border-b border-line last:border-b-0">
              <Link
                href={`/competitions#${c.id}`}
                className="group grid gap-1 py-4 sm:grid-cols-[13rem_1fr_11rem] sm:gap-6"
              >
                <span className="text-sm font-medium text-fg">{c.award}</span>
                <span className="min-w-0">
                  <span className="block text-[15px] text-fg group-hover:text-accent">
                    {name.trim()}: {problem}
                  </span>
                  <span className="mt-0.5 block text-sm text-fg-faint">
                    {c.event} · {c.period}
                  </span>
                </span>
                <span className="font-mono text-sm tabular-nums text-fg sm:text-right">
                  {c.metrics[0]}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
