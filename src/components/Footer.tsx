"use client";

import Link from "next/link";
import { useState } from "react";
import { Facebook, Instagram, Linkedin, Music2, Youtube } from "lucide-react";
import { Logo } from "./Logo";
import { Container, Eyebrow } from "./ui";
import { BrandMark } from "./BrandMark";
import { AppStoreBadge, GooglePlayBadge } from "./StoreBadges";

const services = [
  "Wedding Car Hire",
  "Airport Transfers",
  "Fixed Price Bookings",
  "Sightseeing Tours",
  "Chauffeur Car Service",
  "Event Car Service",
  "Premium Electric Cars",
  "Seaport & Cruise Transfer",
];
const company = ["About Us", "Blogs", "Careers", "Contact Us", "FAQ"];
const more = ["Become Our Partner", "Register As Driver", "Register As Operator"];

function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <div className="relative overflow-hidden border-b border-gold/40">
      <BrandMark className="pointer-events-none absolute bottom-[-260px] left-[65%] w-[320px] text-white/[0.05]" />
      <Container className="relative grid gap-8 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow>Stay Connected</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-[40px]">
            Get Exclusive Offers &amp; Travel Insights
          </h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/60">
            Join 10,000+ discerning travellers. Receive first access to new routes, seasonal promotions, and luxury
            travel tips – delivered straight to your inbox.
          </p>
        </div>
        <form
          className="lg:justify-self-end lg:w-[380px]"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Enter your email address"
            className="w-full rounded-lg border border-gold/60 bg-[#232019] px-4 py-3 text-[13px] text-white placeholder:text-white/50 outline-none focus:border-gold"
          />
          <p className="mt-2 text-[11px] text-white/40">
            {sent ? "Thanks – you're on the list." : "We respect your privacy. Unsubscribe at any time."}
          </p>
        </form>
      </Container>
    </div>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[13px] font-semibold uppercase tracking-wide text-gold">{children}</h3>;
}

function LinkList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((i) => (
        <li key={i}>
          <Link href="#" className="text-[12px] text-white/80 hover:text-gold">
            {i}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function PayBadge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`flex h-6 w-9 items-center justify-center rounded text-[7px] font-bold ${className}`}>{children}</span>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#1a1816]">
      <Newsletter />
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 max-w-[220px] text-[12px] leading-relaxed text-white/70">
            London&apos;s premier chauffeur service. Luxury travel, redefined.
          </p>
          <div className="mt-5 flex gap-2.5">
            {[
              { Icon: Facebook, label: "Facebook" },
              { Icon: Instagram, label: "Instagram" },
              { Icon: Music2, label: "TikTok" },
              { Icon: Linkedin, label: "LinkedIn" },
              { Icon: Youtube, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-gold hover:text-gold"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <FooterHeading>Services</FooterHeading>
          <LinkList items={services} />
        </div>

        <div>
          <FooterHeading>Company</FooterHeading>
          <LinkList items={company} />
          <div className="mt-6">
            <FooterHeading>More Links</FooterHeading>
            <LinkList items={more} />
          </div>
        </div>

        <div>
          <FooterHeading>Download App</FooterHeading>
          <p className="mt-4 text-[11px] font-medium uppercase text-white/80">For Users</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <GooglePlayBadge />
            <AppStoreBadge />
          </div>
          <p className="mt-4 text-[11px] font-medium uppercase text-white/80">For Drivers</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <GooglePlayBadge />
            <AppStoreBadge />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <PayBadge className="bg-[#1a1f71] italic text-white">VISA</PayBadge>
            <PayBadge className="bg-white">
              <span className="h-3 w-3 rounded-full bg-[#eb001b]" />
              <span className="-ml-1 h-3 w-3 rounded-full bg-[#f79e1b]/90" />
            </PayBadge>
            <PayBadge className="bg-[#2e77bc] text-white">AMEX</PayBadge>
            <PayBadge className="bg-white text-ink">G Pay</PayBadge>
            <PayBadge className="bg-white text-ink"> Pay</PayBadge>
          </div>
          <PayBadge className="mt-2 !h-7 !w-11 bg-[#0c62a8] text-white">3D Secure</PayBadge>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] text-white/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Premium Transfers. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-gold">Privacy Policy</Link>
          <Link href="#" className="hover:text-gold">Terms of Service</Link>
          <Link href="#" className="hover:text-gold">Cookie Policy</Link>
        </div>
      </Container>
    </footer>
  );
}
