"use client";

import { useCallback, useState } from "react";
import { Lightbox } from "@/components/Lightbox";

/** Deretan thumbnail dokumentasi; klik untuk membuka lightbox. */
export function PhotoStrip({
  images,
  caption,
  max = 4,
  aspect = "aspect-[4/3]",
}: {
  images: string[];
  caption: string;
  max?: number;
  aspect?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const shown = images.slice(0, max);

  if (shown.length === 0) return null;

  return (
    <>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${Math.max(shown.length, 2)}, minmax(0, 1fr))` }}
      >
        {shown.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${caption}`}
            className={`group relative overflow-hidden rounded-md bg-bg-raised ${aspect}`}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-top transition-opacity duration-200 group-hover:opacity-90"
            />
            {i === shown.length - 1 && images.length > shown.length && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/55 font-mono text-xs text-white">
                +{images.length - shown.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {open !== null && (
        <Lightbox
          images={images}
          index={open}
          caption={caption}
          onClose={close}
          onIndexChange={setOpen}
        />
      )}
    </>
  );
}
