"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { politicianProfile } from "@/data/profile";

const navLinks = [
  { label: "Profile", href: "#about" },
  { label: "Focus Areas", href: "#initiatives" },
  { label: "Press", href: "#press" },
  { label: "Updates", href: "#facebook-updates" },
  { label: "Contact", href: "#citizen-desk" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-300/80 bg-[#F9F7F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#"
          className="text-stone-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-800"
        >
          <span className="block font-serif text-lg font-bold tracking-tight sm:text-xl">
            {politicianProfile.name}
          </span>
          <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-stone-500">
            Lucknow • Uttar Pradesh
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 transition-colors hover:text-stone-950"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-2 text-stone-700 hover:bg-stone-200/60 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-300 bg-[#F9F7F2] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-stone-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
