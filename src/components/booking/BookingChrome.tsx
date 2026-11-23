import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Phone } from "lucide-react";
import { AccountButton } from "@/components/auth/AccountButton";

/** Booking-flow chrome (header, progress stepper, footer). Values from the 1600px booking design. */

const nav = [
  { label: "Home", href: "/" },
  { label: "Airport Transfers", href: "/#services" },
  { label: "Services", href: "/#services", menu: true },
  { label: "Fleet", href: "/#fleet", menu: true },
  { label: "Business", href: "/#business" },
  { label: "Support", href: "/#faq" },
];

export function BookingHeader() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-[60px] max-w-[1328px] items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="Premium Transfers home">
          <Image src="/images/logo.png" alt="Premium Transfers" width={132} height={40} priority className="h-[40px] w-[132px]" />
        </Link>
        <nav className="hidden items-center gap-[28px] lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} className="flex items-center gap-[5px] text-[14px] font-medium text-ink hover:text-gold">
              {n.label}
              {n.menu && (
                <span className="flex h-[14px] w-[14px] items-center justify-center rounded-full border-[1.3px] border-ink">
                  <ChevronDown size={9} strokeWidth={2.6} />
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-[20px]">
          <a href="tel:+442079460958" className="hidden items-center gap-[7px] text-[13px] font-medium text-muted md:flex">
            <Phone size={15} strokeWidth={1.6} /> +44 20 7946 0958
          </a>
          <AccountButton loginClassName="rounded-full bg-ink-2 px-[23px] py-[9px] text-[14px] font-semibold text-white hover:bg-ink" />
        </div>
      </div>
    </header>
  );
}

export const MULTI_DAY_STEPS = ["Trip & Itinerary", "Vehicle Selection", "Passenger Details", "Review & Payment", "Confirmed"];

/** `currentComplete` turns the line after the current step gold (e.g. itinerary finished). */
export const TRANSFER_STEPS = ["Trip Details", "Vehicle Selection", "Passenger Info", "Review & Consent"];

export function BookingStepper({
  current,
  currentComplete = false,
  steps = MULTI_DAY_STEPS,
}: {
  current: number;
  currentComplete?: boolean;
  steps?: string[];
}) {
  return (
    <div className="border-b border-line bg-white">
      <ol className="no-scrollbar mx-auto flex h-[74px] max-w-[1328px] items-center gap-[12px] overflow-x-auto px-4 sm:px-6 lg:justify-center">
        {steps.map((s, i) => {
          const n = i + 1;
          const done = n < current;
          const active = n === current;
          return (
            <li key={s} className="flex shrink-0 items-center gap-[12px]">
              <span className="flex items-center gap-[8px]">
                <span
                  className={`flex h-[28px] w-[28px] items-center justify-center rounded-full text-[12px] font-semibold ${
                    active || done ? "bg-gold text-white" : "border border-line bg-white text-muted"
                  }`}
                >
                  {done ? <Check size={14} strokeWidth={2.4} /> : n}
                </span>
                <span className={`whitespace-nowrap text-[13px] ${active ? "font-semibold text-ink" : "text-muted"}`}>{s}</span>
              </span>
              {n < steps.length && (
                <span className={`h-px w-[40px] ${n < current || (active && currentComplete) ? "bg-gold" : "bg-line"}`} aria-hidden />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function BookingFooter() {
  return (
    <footer className="bg-night">
      <div className="mx-auto flex max-w-[1520px] flex-col gap-3 px-4 py-[38px] text-[13px] sm:flex-row sm:items-center sm:justify-between sm:px-6 xl:px-0">
        <p className="text-[#BFBFBF]">© 2026 Premium Transfers. All rights reserved. Secure SSL booking platform.</p>
        <div className="flex gap-[24px] text-white">
          <Link href="#" className="hover:text-gold">Privacy Policy</Link>
          <Link href="#" className="hover:text-gold">Terms of Service</Link>
          <a href="tel:+442079460958" className="hover:text-gold">Support Hotline</a>
        </div>
      </div>
    </footer>
  );
}
