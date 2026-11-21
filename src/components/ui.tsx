import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car } from "lucide-react";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1152px] px-4 sm:px-6 xl:px-0 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-semibold uppercase tracking-[0.2em] text-gold ${className}`}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  action,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        center ? "items-center text-center md:flex-col md:items-center" : ""
      }`}
    >
      <div className={center ? "max-w-2xl" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          className={`mt-3 text-3xl font-semibold tracking-tight md:text-[34px] ${dark ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
        {text && <p className={`mt-3 text-[15px] ${dark ? "text-white/60" : "text-muted"}`}>{text}</p>}
      </div>
      {action}
    </div>
  );
}

/** Outlined pill with a gold arrow block, e.g. "View full fleet →" */
export function ArrowButton({ href, children, dark = false }: { href: string; children: ReactNode; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex shrink-0 self-start items-stretch overflow-hidden md:self-auto rounded-md border border-gold text-sm font-medium transition ${
        dark ? "bg-black text-white" : "bg-white text-ink"
      }`}
    >
      <span className="px-4 py-2.5">{children}</span>
      <span className="flex items-center bg-gold px-3 text-white transition group-hover:bg-gold-dark">
        <ArrowRight size={16} />
      </span>
    </Link>
  );
}

export function GoldButton({
  href,
  children,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  const cls = `inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gold-dark ${className}`;
  return href ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <button type="button" className={cls}>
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
  label,
  position,
}: {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: string;
  /** CSS object-position, e.g. "65% center", to keep the subject in frame when cropped. */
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
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[radial-gradient(ellipse_at_50%_70%,#3a3226_0%,#141210_55%,#080808_100%)] text-white/25"
        >
          <Car size={40} strokeWidth={1.2} />
          {label && <span className="px-4 text-center text-[11px] uppercase tracking-widest">{label}</span>}
        </div>
      )}
    </div>
  );
}

export function Stars({ count = 5, className = "" }: { count?: number; className?: string }) {
  return (
    <span className={`tracking-[2px] text-gold ${className}`} aria-label={`${count} stars`}>
      {"★".repeat(count)}
    </span>
  );
}
