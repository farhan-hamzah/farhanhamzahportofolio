"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/competitions", label: "Competitions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-line">
      {/* Mobile: nama + toggle di baris pertama, link di baris kedua. Desktop: satu baris. */}
      <nav className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-6 px-6 text-sm sm:h-14 sm:flex-nowrap">
        <Link href="/" className="flex h-12 shrink-0 items-center font-semibold text-fg sm:h-auto">
          {profile.name}
        </Link>

        <div className="order-last -mx-1 flex w-full items-center justify-between gap-3 overflow-x-auto px-1 pb-3 sm:order-none sm:ml-auto sm:w-auto sm:justify-start sm:gap-6 sm:pb-0">
          {links.map((l) => {
            const active =
              l.href === "/"
                ? pathname === "/" || pathname.startsWith("/projects")
                : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`shrink-0 whitespace-nowrap py-1 transition-colors ${
                  active ? "font-medium text-fg" : "text-fg-faint hover:text-fg"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
        <div className="ml-auto sm:ml-0">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
