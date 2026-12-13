"use client";

import { useState } from "react";

type ContactCardProps = {
  label: string;
  value: string;
  href: string;
  copyValue: string;
};

export function ContactCard({ label, value, href, copyValue }: ContactCardProps) {
  const [copied, setCopied] = useState(false);
  const isMail = href.startsWith("mailto:");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API bisa gagal di browser lama / konteks non-HTTPS —
      // gagal diam-diam, tombol tetap bisa diklik ulang tanpa error ke user.
    }
  };

  return (
    <li className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr_auto]">
      <span className="text-sm text-fg-faint">{label}</span>
      <a
        href={href}
        target={isMail ? undefined : "_blank"}
        rel={isMail ? undefined : "noreferrer"}
        className="col-span-2 row-start-2 break-all text-base font-medium text-fg transition-colors hover:text-accent sm:col-span-1 sm:row-start-auto sm:text-lg"
      >
        {value}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="col-start-2 row-start-1 text-sm text-fg-dim transition-colors hover:text-fg sm:col-start-auto sm:row-start-auto"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </li>
  );
}
