"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { label: "Home", href: "/", active: true },
  {
    label: "Services",
    href: "#services",
    children: ["Airport Transfers", "City Rides", "Chauffeur by the Hour", "Events & Groups"],
  },
  { label: "Fleet", href: "#fleet", children: ["Luxury", "Saloon", "SUV", "Van"] },
  { label: "For Business", href: "#business" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
  { label: "Support", href: "#faq" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 xl:px-0">
      <div className="mx-auto flex h-14 max-w-[1152px] items-center justify-between rounded-b-2xl bg-white px-5 shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`flex items-center gap-1 py-4 text-[13px] font-medium text-ink transition hover:text-gold ${
                  item.active ? "after:absolute after:bottom-3 after:left-0 after:h-[2px] after:w-full after:bg-gold" : ""
                }`}
              >
                {item.label}
                {item.children && <ChevronDown size={14} />}
              </Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 rounded-xl bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link
                      key={c}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-[13px] text-ink hover:bg-cream hover:text-gold"
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href="tel:+442079460958" className="flex items-center gap-1.5 text-[12px] text-ink">
            <Phone size={13} /> +44 20 7946 0958
          </a>
          <Link href="#login" className="rounded-lg bg-black px-5 py-2 text-[13px] font-medium text-white hover:bg-ink">
            Log in
          </Link>
        </div>

        <button
          type="button"
          className="p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-[1152px] rounded-2xl bg-white p-4 shadow-xl lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-cream"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <a href="tel:+442079460958" className="flex items-center gap-1.5 text-sm">
              <Phone size={14} /> +44 20 7946 0958
            </a>
            <Link href="#login" className="rounded-lg bg-black px-5 py-2 text-sm text-white">
              Log in
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function BookNowTab() {
  return (
    <div className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col overflow-hidden rounded-l-lg shadow-lg md:flex">
      <a
        href="#book"
        className="flex flex-col items-center bg-gradient-to-b from-[#dfe6ee] to-white px-2.5 py-3 text-[11px] font-semibold leading-[1.55] text-ink"
      >
        {"BOOK".split("").map((c, i) => (
          <span key={i}>{c}</span>
        ))}
        <span className="h-2" />
        {"NOW".split("").map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </a>
      <a href="tel:+442079460958" aria-label="Call us" className="flex justify-center bg-gold py-2.5 text-white">
        <Phone size={14} />
      </a>
    </div>
  );
}
