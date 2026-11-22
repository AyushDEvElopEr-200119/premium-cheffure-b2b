import Image from "next/image";
import Link from "next/link";
import { Car } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Layout values come from the Figma export "Homepage - Desktop (1600)".
 * Content column: 1280px (x 160 → 1440 on a 1600px canvas).
 */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  // 1328 = 1280 content + 2×24 padding, so the 1280 column never forces a horizontal scrollbar.
  return <div className={`mx-auto w-full max-w-[1328px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] font-semibold uppercase leading-[16px] tracking-[0.2em] text-gold-dark ${className}`}>
      {children}
    </p>
  );
}

/**
 * Standard section header (Fleet, Services, Routes, Blog): eyebrow 13/16, title 32/40, subtitle 18/26,
 * with an optional action button aligned 28px below the eyebrow.
 */
export function SectionHeader({
  eyebrow,
  title,
  text,
  action,
  dark = false,
  titleExtra,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  titleExtra?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="mt-[13px] flex flex-wrap items-center gap-x-[3px]">
          <h2
            className={`text-[28px] font-semibold leading-[36px] tracking-[-0.01em] md:text-[32px] md:leading-[40px] md:tracking-normal ${
              dark ? "text-white" : "text-ink-2"
            }`}
          >
            {title}
          </h2>
          {titleExtra}
        </div>
        {text && (
          <p
            className={`mt-[15px] text-[16px] leading-[24px] md:text-[18px] md:leading-[26px] ${
              dark ? "text-[#999999]" : "text-muted"
            }`}
          >
            {text}
          </p>
        )}
      </div>
      {action && <div className="shrink-0 md:mt-[28px]">{action}</div>}
    </div>
  );
}

/** Outlined button with a gold arrow block, e.g. "View full fleet →" (44px tall). */
export function ArrowButton({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-[44px] items-stretch overflow-hidden rounded-[6px] border border-gold text-[16px] font-medium transition ${
        dark ? "bg-black text-white" : "bg-white text-ink"
      }`}
    >
      <span className="flex items-center pl-[18px] pr-[10px]">{children}</span>
      <span className="flex w-[44px] items-center justify-center bg-[#C99F36] text-white transition group-hover:bg-gold-hover">
        <svg width="19" height="14" viewBox="0 0 19 14" fill="none" aria-hidden>
          <path d="M1 7h16.8M11.1 1 17.2 7l-6.1 6.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </Link>
  );
}

export function GoldButton({
  href,
  children,
  className = "",
  type = "button",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}) {
  const cls = `inline-flex items-center justify-center bg-gold font-semibold text-white transition hover:bg-gold-hover ${className}`;
  return href ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <button type={type} className={cls}>
      {children}
    </button>
  );
}

/** Renders a photo when `src` is set, otherwise a dark placeholder. See src/lib/images.ts. */
export function Photo({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
  position,
}: {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center bg-[#141210] text-white/25">
          <Car size={40} strokeWidth={1.2} />
        </div>
      )}
    </div>
  );
}

export function Stars({ className = "", size = 11 }: { className?: string; size?: number }) {
  return (
    <span className={`flex gap-[4px] ${className}`} aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 12 12" aria-hidden>
          <path d="M6 .6 7.6 4l3.8.4-2.8 2.6.8 3.7L6 8.8 2.6 10.7l.8-3.7L.6 4.4 4.4 4 6 .6Z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}
