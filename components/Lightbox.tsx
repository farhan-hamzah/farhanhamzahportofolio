"use client";

import { useEffect } from "react";

type LightboxProps = {
  images: string[];
  index: number;
  caption: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

/** Viewer foto layar penuh. Esc menutup, panah kiri/kanan berpindah foto. */
export function Lightbox({ images, index, caption, onClose, onIndexChange }: LightboxProps) {
  const count = images.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (count > 1 && e.key === "ArrowRight") onIndexChange((index + 1) % count);
      if (count > 1 && e.key === "ArrowLeft") onIndexChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [count, index, onClose, onIndexChange]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col bg-[#0d0c0b]/95 text-[#ece9e2]"
    >
      <div className="flex items-center justify-between px-5 py-4 text-sm">
        <p className="truncate pr-4 text-[#b3aea4]">
          {caption}
          {count > 1 && (
            <span className="ml-3 font-mono text-xs">
              {index + 1}/{count}
            </span>
          )}
        </p>
        <button type="button" onClick={onClose} className="shrink-0 hover:underline">
          Close
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center gap-4 px-4 pb-6">
        {count > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onIndexChange((index - 1 + count) % count);
            }}
            aria-label="Previous photo"
            className="hidden px-2 py-8 text-xl text-[#b3aea4] hover:text-white sm:block"
          >
            ←
          </button>
        )}
        <img
          src={images[index]}
          alt={`${caption} — photo ${index + 1}`}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full w-auto max-w-full object-contain"
        />
        {count > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onIndexChange((index + 1) % count);
            }}
            aria-label="Next photo"
            className="hidden px-2 py-8 text-xl text-[#b3aea4] hover:text-white sm:block"
          >
            →
          </button>
        )}
      </div>
    </div>
  );
}
