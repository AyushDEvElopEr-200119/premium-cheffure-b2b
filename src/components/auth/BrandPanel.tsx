import Image from "next/image";
import Link from "next/link";
import { Building2, Clock3, ShieldCheck, Star } from "lucide-react";

/**
 * Backdrop of the auth screens: the whole page is night-dark, with a Rolls-Royce Phantom photo
 * (Pexels #19273958, Pexels licence: free for commercial use) filling the left and fading into
 * black under the sign-in card. On desktop the headline and trust points sit bottom-left;
 * on small screens the photo becomes a banner above the card.
 */

const TRUST = [
  { icon: ShieldCheck, label: "TfL Licensed" },
  { icon: Star, label: "4.9 on Google" },
  { icon: Clock3, label: "24/7 dispatch" },
];

export function BrandBackdrop() {
  return (
    <>
      {/* Photo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] [mask-image:linear-gradient(to_bottom,#000_45%,transparent)] lg:inset-y-0 lg:right-auto lg:h-auto lg:w-[64%] lg:[mask-image:linear-gradient(to_right,#000_50%,transparent_98%)]">
        <Image
          src="/images/auth/phantom-night.jpg"
          alt=""
          aria-hidden
          fill
          priority
          quality={90}
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover object-[50%_78%] lg:object-[50%_100%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,9,0.85)_0%,rgba(10,10,9,0.25)_22%,transparent_40%)] lg:bg-[linear-gradient(to_bottom,rgba(10,10,9,0.85)_0%,rgba(10,10,9,0.2)_20%,transparent_45%,rgba(10,10,9,0.55)_72%,rgba(10,10,9,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[#C9A036]/[0.08] mix-blend-color" />
      </div>

      {/* Warm glow behind the card */}
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(40%_55%_at_78%_45%,rgba(201,160,54,0.14),transparent_70%)] lg:block" />

      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-[24px] sm:px-10 lg:px-[clamp(32px,4vw,64px)] lg:pt-[clamp(22px,4vh,40px)]">
        <Link href="/" aria-label="Premium Transfers home">
          <Image src="/images/logo.png" alt="Premium Transfers" width={128} height={36} className="h-[36px] w-[128px]" />
        </Link>
        <span className="inline-flex items-center gap-[8px] rounded-full border border-white/15 bg-black/30 px-[12px] py-[6px] text-[12px] font-medium text-white/80 backdrop-blur-md">
          <Building2 size={14} className="text-gold" /> Business portal
        </span>
      </header>

      {/* Headline (desktop) */}
      <div className="absolute bottom-0 left-0 z-10 hidden w-[50%] px-[clamp(32px,4vw,64px)] pb-[clamp(24px,5vh,48px)] text-white lg:block">
        <p className="flex items-center gap-[12px] text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
          <span className="h-px w-[32px] bg-gold/70" /> Corporate chauffeur service · London
        </p>
        <h2 className="mt-[12px] text-[clamp(32px,3.1vw,52px)] font-semibold leading-[1.05] tracking-[-0.03em]">
          Arrive with <span className="bg-[linear-gradient(90deg,#F1DC9C,#C9A036)] bg-clip-text text-transparent">distinction.</span>
        </h2>
        <p className="mt-[12px] max-w-[440px] text-[15px] leading-[24px] text-white/60 [@media(max-height:760px)]:hidden">
          Chauffeured travel for your team and clients. Fixed pricing, one monthly invoice, zero compromise.
        </p>
        <ul className="mt-[clamp(16px,2.6vh,24px)] flex flex-wrap gap-x-[22px] gap-y-[8px]">
          {TRUST.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-[7px] text-[13px] font-medium text-white/80">
              <Icon size={14} className="text-gold" /> {label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
