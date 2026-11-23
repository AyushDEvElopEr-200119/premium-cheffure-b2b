"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AccountButton } from "./auth/AccountButton";

const nav = [
  { label: "Home", href: "/", active: true },
  { label: "Services", href: "#services", children: ["Airport Transfers", "City Rides", "Chauffeur by the Hour", "Events & Groups"] },
  { label: "Fleet", href: "#fleet", children: ["Luxury", "Saloon", "SUV", "Van"], chevronGap: true },
  { label: "For Business", href: "#business" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
  { label: "Support", href: "#faq" },
];

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M2.5 5 7 9.5 11.5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M21.97 18.33c0 .36-.08.73-.25 1.09-.17.36-.39.7-.68 1.02-.49.54-1.03.93-1.64 1.18-.6.25-1.25.38-1.95.38-1.02 0-2.11-.24-3.26-.73s-2.3-1.15-3.44-1.98a28.75 28.75 0 0 1-3.28-2.8 28.42 28.42 0 0 1-2.79-3.27c-.82-1.14-1.48-2.28-1.96-3.41C2.24 8.67 2 7.58 2 6.54c0-.68.12-1.33.36-1.93.24-.61.62-1.17 1.15-1.67C4.15 2.31 4.85 2 5.59 2c.28 0 .56.06.81.18.26.12.49.3.67.56l2.32 3.27c.18.25.31.48.4.7.09.21.14.42.14.61 0 .24-.07.48-.21.71-.13.23-.32.47-.56.71l-.76.79c-.11.11-.16.24-.16.4 0 .08.01.15.03.23.03.08.06.14.08.2.18.33.49.76.93 1.28.45.52.93 1.05 1.45 1.58.54.53 1.06 1.02 1.59 1.47.52.44.95.74 1.29.92.05.02.11.05.18.08.08.03.16.04.25.04.17 0 .3-.06.41-.17l.76-.75c.25-.25.49-.44.72-.56.23-.14.46-.21.71-.21.19 0 .39.04.61.13.22.09.45.22.7.39l3.31 2.35c.26.18.44.39.55.64.1.25.16.5.16.78Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
      />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 xl:px-0">
      <div className="relative mx-auto flex h-[60px] max-w-[1280px] items-center justify-between rounded-b-[20px] bg-white px-5 shadow-[0_0_30px_rgba(0,0,0,0.15)] lg:block lg:px-0">
        <Link href="/" aria-label="Premium Transfers home" className="lg:absolute lg:left-5 lg:top-[9px]">
          <Image src="/images/logo.png" alt="Premium Transfers" width={139} height={42} priority className="h-[42px] w-[139px]" />
        </Link>

        <nav className="absolute left-[190px] top-0 hidden h-[60px] items-center gap-[20px] lg:flex xl:left-[304px] xl:gap-[29px]" aria-label="Main">
          {nav.map((item) => (
            <div key={item.label} className="group relative flex h-full items-center">
              <Link
                href={item.href}
                className="flex items-center gap-[6px] text-[14px] font-medium leading-[20px] tracking-[-0.01em] text-ink transition hover:text-gold"
              >
                {item.label}
                {item.children && (
                  <span className={item.chevronGap ? "ml-[6px]" : ""}>
                    <Chevron />
                  </span>
                )}
              </Link>
              {item.active && <span className="absolute left-[-1px] top-[46.5px] h-[2px] w-[41px] bg-gold" />}
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 rounded-xl bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {item.children.map((c) => (
                    <Link key={c} href={item.href} className="block rounded-lg px-3 py-2 text-[13px] text-ink hover:bg-cream hover:text-gold">
                      {c}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Phone + account sit together on the right, so a wider signed-in button pushes the phone left
            instead of overlapping it. Signed out, this puts the phone at x 1017 as in the design. */}
        <div className="absolute right-5 top-0 hidden h-[60px] items-center gap-[21.5px] lg:flex">
          {/* Below 1280px there's no room for menu + phone + account, so the phone hides (it's in the mobile menu). */}
          <a href="tel:+442079460958" className="hidden items-center gap-[7px] whitespace-nowrap text-[13px] font-medium tracking-[-0.01em] text-muted xl:flex">
            <PhoneIcon /> +44 20 7946 0958
          </a>
          <AccountButton loginClassName="flex h-[38px] w-[88px] items-center justify-center rounded-[19px] bg-ink-2 text-[14px] font-medium text-white hover:bg-ink" />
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
        <div className="mx-auto mt-2 max-w-[1280px] rounded-2xl bg-white p-4 shadow-xl lg:hidden">
          {nav.map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-cream">
              {item.label}
            </Link>
          ))}
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <a href="tel:+442079460958" className="flex items-center gap-1.5 text-sm text-muted">
              <PhoneIcon /> +44 20 7946 0958
            </a>
            <AccountButton loginClassName="rounded-full bg-ink-2 px-5 py-2 text-sm text-white" />
          </div>
        </div>
      )}
    </header>
  );
}

/** Fixed "BOOK NOW" tab on the right edge (design: x 1559–1600, y 270–516). */
export function BookNowTab() {
  return (
    <div className="fixed right-0 top-[270px] z-40 hidden w-[41px] flex-col overflow-hidden rounded-l-[8px] shadow-[-1px_8px_19px_rgba(0,0,0,0.05),-4px_34px_34px_rgba(0,0,0,0.04),-10px_76px_46px_rgba(0,0,0,0.03)] md:flex">
      <a
        href="#book"
        className="flex h-[198px] flex-col items-center justify-center bg-[linear-gradient(0deg,#C7B4B5_0%,#F1F1F1_46%,#BBBABE_73%,#9BC5E0_100%)] text-[16px] font-bold leading-[22px] text-ink"
      >
        {"BOOK".split("").map((c, i) => (
          <span key={i}>{c}</span>
        ))}
        <span className="h-[14px]" />
        {"NOW".split("").map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </a>
      <a href="tel:+442079460958" aria-label="Call us" className="flex h-[48px] items-center justify-center bg-gold text-white">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path d="M16.5 10.2c0 3.4-1.4 4.9-4.6 5.2M3.5 10.1c0 3.3 1.3 4.8 4.4 5.2M10 18V9.5M7.5 12 10 9.5l2.5 2.5M5.6 7.4c-1.3 0-2.1-.8-2.1-2.3 0-3 1.6-3.6 6.5-3.6s6.5.6 6.5 3.6c0 1.5-.8 2.3-2.1 2.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
