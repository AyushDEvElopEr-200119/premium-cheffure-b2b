"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { images } from "@/lib/images";
import { Container } from "./ui";
import { BrandRings } from "./BrandRings";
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

const socialPaths: { label: string; d: string }[] = [
  { label: "Facebook", d: "M10.3 18v-6.6h2.2l.3-2.6h-2.5V7.2c0-.7.2-1.3 1.3-1.3h1.3V3.6c-.2 0-1-.1-2-.1-2 0-3.3 1.2-3.3 3.4v1.9H5.4v2.6h2.2V18" },
  { label: "Instagram", d: "M7.5 1.7h5c3.2 0 5.8 2.6 5.8 5.8v5c0 3.2-2.6 5.8-5.8 5.8h-5c-3.2 0-5.8-2.6-5.8-5.8v-5c0-3.2 2.6-5.8 5.8-5.8Zm2.5 5.1a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm4.6-1.6h0" },
  { label: "TikTok", d: "M11.5 2.5v9.7a2.9 2.9 0 1 1-2.9-2.9M11.5 2.5c.3 2.3 1.9 3.9 4.2 4.1" },
  { label: "LinkedIn", d: "M4.4 8.2v8M4.4 4.5v.1M8.4 16.2v-8M8.4 11.7c0-2.2 1.3-3.6 3.2-3.6 1.8 0 2.9 1.3 2.9 3.4v4.7" },
  { label: "YouTube", d: "M14.2 16.7H5.8c-2.5 0-4.2-1.7-4.2-4.2V7.5c0-2.5 1.7-4.2 4.2-4.2h8.4c2.5 0 4.2 1.7 4.2 4.2v5c0 2.5-1.7 4.2-4.2 4.2ZM9.4 7.6l2.1 1.3c.8.5.8 1.3 0 1.8l-2.1 1.3c-.8.5-1.5.1-1.5-.9V8.5c0-1 .7-1.4 1.5-.9Z" },
];

function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <div className="relative overflow-hidden border-b border-gold lg:h-[356px]">
      {/* Design: 2 logo rings at (1047.6, 9404.8), 403 wide, white @ 5% */}
      <BrandRings rings={2} className="pointer-events-none absolute left-[calc(50%+248px)] top-[250px] hidden w-[403px] text-white opacity-5 lg:block" />
      <Container className="relative grid gap-8 py-16 lg:grid-cols-[860fr_420fr] lg:gap-0 lg:py-0">
        <div className="lg:pt-[63px]">
          <p className="text-[15px] font-semibold uppercase leading-[18px] tracking-[0.22em] text-gold-soft">Stay Connected</p>
          <h2 className="mt-[16px] text-[34px] font-bold leading-[44px] tracking-[-0.01em] text-white md:text-[48px] md:tracking-normal md:leading-[60px]">
            Get Exclusive Offers &amp; Travel
            <br className="hidden md:block" /> Insights
          </h2>
          <p className="mt-[15px] max-w-[670px] text-[16px] leading-[28px] text-[#A3A3A3] md:text-[18px] md:leading-[30px]">
            Join 10,000+ discerning travellers. Receive first access to new routes, seasonal promotions, and luxury travel
            tips - delivered straight to your inbox.
          </p>
        </div>
        <form
          className="lg:pt-[140px]"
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
            className="h-[52px] w-full rounded-[8px] border border-gold-soft bg-white/5 px-[24px] text-[16px] text-white outline-none placeholder:text-[#A3A3A3] focus:border-gold"
          />
          <p className="mt-[7px] text-[13px] leading-[18px] text-muted">
            {sent ? "Thanks – you're on the list." : "We respect your privacy. Unsubscribe at any time."}
          </p>
        </form>
      </Container>
    </div>
  );
}

function FooterHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`text-[16px] font-medium uppercase leading-[20px] text-gold-soft ${className}`}>{children}</h3>;
}

function LinkList({ items }: { items: string[] }) {
  return (
    <ul className="mt-[17px] space-y-[9px]">
      {items.map((i) => (
        <li key={i} className="leading-[20px]">
          <Link href="#" className="text-[14px] tracking-[-0.025em] text-white hover:text-gold">
            {i}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Payments() {
  return (
    <>
      <div className="mt-[20px] flex flex-wrap gap-[12px]">
        <span className="flex h-[24px] w-[36px] items-center justify-center rounded-[4px] border border-black/20 bg-[#1434CB] text-[9px] font-extrabold italic text-white">VISA</span>
        <span className="flex h-[24px] w-[36px] items-center justify-center rounded-[4px] bg-white">
          <span className="h-[12px] w-[12px] rounded-full bg-[#EB001B]" />
          <span className="-ml-[5px] h-[12px] w-[12px] rounded-full bg-[#F79E1B] mix-blend-multiply" />
        </span>
        <span className="flex h-[24px] w-[40px] items-center justify-center rounded-[4px] bg-[#016FD0] text-[6px] font-bold leading-[6px] text-white">
          AMERICAN
          <br />
          EXPRESS
        </span>
        <span className="flex h-[24px] w-[40px] items-center justify-center rounded-[4px] bg-white text-[10px] font-medium text-[#3C4043]">
          <b className="text-[#4285F4]">G</b>&nbsp;Pay
        </span>
        <span className="flex h-[24px] w-[40px] items-center justify-center rounded-[4px] bg-white text-[11px] font-semibold text-black"> Pay</span>
      </div>
      <span className="mt-[20px] flex h-[33px] w-[69px] flex-col items-center justify-center rounded-[4px] border border-black/20 bg-[#016FD0] text-[9px] font-bold leading-[10px] text-white">
        3D
        <span className="text-[5px] font-medium">SECURE</span>
      </span>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-night">
      <Newsletter />
      <Container className="grid gap-10 pt-[80px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[92px]">
        <div>
          <Image src={images.logoFooter} alt="Premium Transfers" width={146} height={44} className="h-[44px] w-[146px]" />
          <p className="mt-[20px] max-w-[290px] text-[14px] leading-[21px] tracking-[-0.025em] text-[#BFBFBF]">
            London&apos;s premier chauffeur service. Luxury travel, redefined.
          </p>
          <div className="mt-[20px] flex gap-[12px]">
            {socialPaths.map(({ label, d }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-gold-soft/20 text-white hover:border-gold hover:text-gold"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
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
          <FooterHeading className="mt-[24px]">More Links</FooterHeading>
          <LinkList items={more} />
        </div>

        <div>
          <FooterHeading>Download App</FooterHeading>
          <p className="mt-[21px] text-[13px] font-medium uppercase leading-[18px] text-[#BFBFBF]">For Users</p>
          <div className="mt-[13px] flex gap-[13px]">
            <GooglePlayBadge small />
            <AppStoreBadge small />
          </div>
          <p className="mt-[20px] text-[13px] font-medium uppercase leading-[18px] text-[#BFBFBF]">For Drivers</p>
          <div className="mt-[13px] flex gap-[13px]">
            <GooglePlayBadge small />
            <AppStoreBadge small />
          </div>
          <Payments />
        </div>
      </Container>

      <Container>
        <div className="mt-[47px] flex flex-col gap-3 border-t border-white/15 pb-[47px] pt-[47px] text-[13px] leading-[20px] tracking-[-0.025em] sm:flex-row sm:justify-between">
          <p className="text-[#BFBFBF]">© 2026 Premium Transfers. All rights reserved.</p>
          <div className="flex gap-[24px] text-white">
            <Link href="#" className="hover:text-gold">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold">Terms of Service</Link>
            <Link href="#" className="hover:text-gold">Cookie Policy</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
