"use client";

/**
 * Tema disimpan di atribut data-theme pada <html> (di-set oleh inline script di layout
 * sebelum paint). Toggle cukup membalik atribut itu; ikon berputar lewat CSS,
 * jadi tidak perlu state React dan tidak ada mismatch saat hydrate.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.getAttribute("data-theme") !== "dark";
    if (dark) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    try {
      window.localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
    } catch {
      // localStorage bisa diblokir (mode privat); tema tetap berganti untuk sesi ini.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="flex h-8 w-8 shrink-0 items-center justify-center text-fg-faint transition-colors hover:text-fg"
    >
      <svg viewBox="0 0 16 16" aria-hidden className="theme-icon h-4 w-4">
        <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
      </svg>
    </button>
  );
}
