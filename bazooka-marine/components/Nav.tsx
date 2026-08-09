"use client";

import Image from "next/image";
import { useState } from "react";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#marketplace", label: "Marketplace" },
  { href: "#equipment", label: "Equipment" },
  { href: "#why", label: "Why Bazooka" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sea-500/15 bg-ink-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo.png"
            alt="Bazooka Marine International logo"
            width={360}
            height={113}
            className="h-9 w-auto"
            priority
          />
          <span className="sr-only">Bazooka Marine International</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-steel-300 transition-colors hover:text-sea-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-display text-sm font-bold uppercase tracking-widest bg-sea-500 px-5 py-2.5 text-ink-950 transition-colors hover:bg-sea-400"
          >
            List equipment
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          className="flex h-11 w-11 items-center justify-center border border-sea-500/30 text-sea-400 lg:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-sea-500/15 px-5 pb-6 pt-3 lg:hidden"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-steel-800/60 py-3 text-base font-medium text-steel-200 transition-colors hover:text-sea-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="font-display mt-5 block bg-sea-500 px-5 py-3 text-center text-sm font-bold uppercase tracking-widest text-ink-950 transition-colors hover:bg-sea-400"
          >
            List equipment
          </a>
        </nav>
      )}
    </header>
  );
}
