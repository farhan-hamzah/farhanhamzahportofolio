import type { ReactNode } from "react";

/** Pembuka halaman dalam: judul polos + satu paragraf penjelasan. */
export function PageIntro({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="pb-10 pt-14 sm:pt-20">
      <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h1>
      {children && (
        <div className="mt-4 max-w-2xl text-base leading-relaxed text-fg-dim">{children}</div>
      )}
    </header>
  );
}
