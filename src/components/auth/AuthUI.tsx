"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Check, Eye, EyeOff, Info } from "lucide-react";
import { AppStoreBadge, GooglePlayBadge } from "@/components/StoreBadges";

/* Shared pieces for the auth screens. Values from the 1600px "Welcome Back" / "Create Your Account" designs. */

export function AuthShell({
  image = "/images/auth/login.jpg",
  legal = true,
  children,
}: {
  image?: string;
  /** The "By signing in, you agree…" line at the foot of the form column. */
  legal?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-white lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
      {/* Brand panel: the photo takes whatever height the copy leaves, so the two never overlap. */}
      <aside className="relative hidden flex-col overflow-hidden bg-[#0B0B0A] lg:flex">
        <div className="relative min-h-0 flex-1 [mask-image:linear-gradient(to_bottom,#000_80%,transparent)]">
          <Image src={image} alt="" fill priority sizes="50vw" className="object-cover object-[center_75%]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.25),transparent_30%)]" />
        </div>
        <Link href="/" aria-label="Premium Transfers home" className="absolute left-[64px] top-[clamp(32px,6.2vh,62px)]">
          <Image src="/images/logo.png" alt="Premium Transfers" width={128} height={36} className="h-[36px] w-[128px]" />
        </Link>
        <div className="relative shrink-0 px-[60px] pb-[clamp(32px,6vh,60px)] pt-[12px]">
          <p className="text-[38px] font-medium leading-[44px] tracking-[-0.01em] text-white">
            Arrive with <span className="font-semibold text-gold">distinction</span>
          </p>
          <p className="mt-[10px] text-[16px] text-white/75">London&apos;s premier chauffeur service. Fixed pricing. Zero compromise.</p>
          <ul className="mt-[22px] flex flex-wrap gap-[12px]">
            {["TfL Licensed", "4.9★ Google", "24/7 Service"].map((t) => (
              <li key={t} className="rounded-full bg-[#F5F0E6] px-[12px] py-[5px] text-[12px] font-medium text-ink">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-[30px] text-[13px] font-medium uppercase tracking-[0.04em] text-white/80">For Users</p>
          <div className="mt-[12px] flex gap-[12px]">
            <GooglePlayBadge small />
            <AppStoreBadge small />
          </div>
        </div>
      </aside>

      {/* Form column */}
      {/* On desktop only this column scrolls (if the window is very short); the page itself never does. */}
      <main className="relative flex flex-col px-5 pb-[24px] pt-[32px] sm:px-10 lg:h-screen lg:overflow-y-auto lg:pt-[clamp(32px,8.4vh,84px)]">
        <Link href="/" aria-label="Premium Transfers home" className="mb-[40px] lg:hidden">
          <Image src="/images/logo.png" alt="Premium Transfers" width={128} height={36} className="h-[36px] w-[128px]" />
        </Link>
        <div className="mx-auto w-full max-w-[480px] flex-1">{children}</div>
        {legal && (
          <p className="mx-auto mt-[24px] max-w-[480px] shrink-0 text-center text-[12px] text-muted">
            By signing in, you agree to our{" "}
            <Link href="#" className="text-gold underline underline-offset-2">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="#" className="text-gold underline underline-offset-2">
              Privacy Policy
            </Link>
          </p>
        )}
      </main>
    </div>
  );
}

export function AuthHeading({ title, sub, tab = true }: { title: string; sub: React.ReactNode; tab?: boolean }) {
  return (
    <>
      <h1 className="text-[32px] font-bold leading-[40px] tracking-[-0.01em] text-ink">{title}</h1>
      <p className="mt-[8px] text-[16px] text-muted">{sub}</p>
      {tab && (
        <div className="mt-[28px] inline-block border-b-2 border-gold pb-[8px] text-[15px] font-medium text-ink" role="presentation">
          Personal
        </div>
      )}
    </>
  );
}

export const inputCls =
  "h-[48px] w-full rounded-[6px] border border-line bg-white px-[15px] text-[15px] text-ink outline-none transition placeholder:text-[#9C948C] focus:border-gold aria-[invalid=true]:border-[#DC6B4A]";

export function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-[8px] block text-[14px] font-medium text-ink">
        {label}
        {required && <span className="ml-[4px] text-gold">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-[6px] text-[13px] text-[#C2410C]">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  autoComplete,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete: string;
  invalid?: boolean;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className={`${inputCls} pr-[52px]`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-[12px] top-1/2 flex h-[32px] w-[32px] -translate-y-1/2 items-center justify-center rounded-full text-ink transition hover:bg-[#F5F5F4]"
      >
        {show ? <Eye size={21} strokeWidth={1.5} /> : <EyeOff size={21} strokeWidth={1.5} />}
      </button>
    </div>
  );
}

export function CheckRow({ checked, onChange, children, invalid }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode; invalid?: boolean }) {
  return (
    <label className="relative flex cursor-pointer items-center gap-[10px] text-[14px] text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" aria-invalid={invalid} />
      <span
        aria-hidden
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition peer-focus-visible:ring-2 peer-focus-visible:ring-gold/40 ${
          checked ? "border-gold bg-gold text-white" : invalid ? "border-[#DC6B4A] bg-white" : "border-line bg-white"
        }`}
      >
        {checked && <Check size={12} strokeWidth={3} />}
      </span>
      <span>{children}</span>
    </label>
  );
}

export function PrimaryButton({ children, busy, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { busy?: boolean }) {
  return (
    <button
      {...rest}
      disabled={busy || rest.disabled}
      className={`flex h-[48px] w-full items-center justify-center gap-[8px] rounded-[6px] bg-gold text-[16px] font-medium text-white transition hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-70 ${rest.className ?? ""}`}
    >
      {busy && <span className="h-[16px] w-[16px] animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />}
      {children}
    </button>
  );
}

/** A link styled as the primary gold button. */
export function PrimaryLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`flex h-[48px] w-full items-center justify-center rounded-[6px] bg-gold text-[16px] font-medium text-white transition hover:bg-gold-hover ${className}`}
    >
      {children}
    </Link>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="16" height="19" viewBox="0 0 384 512" fill="currentColor" aria-hidden>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

export function SocialSignIn({ onUnavailable }: { onUnavailable: (provider: string) => void }) {
  return (
    <>
      <div className="mt-[30px] flex items-center gap-[16px] text-[12px] text-muted">
        <span className="h-px flex-1 bg-line" />
        or continue with
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="mt-[20px] grid grid-cols-2 gap-[20px]">
        {[
          { name: "Google", icon: <GoogleIcon /> },
          { name: "Apple", icon: <AppleIcon /> },
        ].map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => onUnavailable(p.name)}
            className="flex h-[44px] items-center justify-center gap-[10px] rounded-[6px] border border-line bg-white text-[15px] font-medium text-ink transition hover:border-gold"
          >
            {p.icon} {p.name}
          </button>
        ))}
      </div>
    </>
  );
}

export function Notice({ children, tone = "info" }: { children: React.ReactNode; tone?: "info" | "error" }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`mt-[16px] flex gap-[8px] rounded-[6px] border px-[14px] py-[10px] text-[13px] leading-[19px] ${
        tone === "error" ? "border-[#F3C4B5] bg-[#FDF2EE] text-[#9A3412]" : "border-gold/40 bg-[#FFFBEB] text-ink"
      }`}
    >
      <Info size={15} className={`mt-[2px] shrink-0 ${tone === "error" ? "" : "text-gold"}`} />
      <span>{children}</span>
    </p>
  );
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  invalid,
  autoFocus,
}: {
  length?: number;
  value: string;
  onChange: (v: string) => void;
  invalid?: boolean;
  autoFocus?: boolean;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] ?? "");
  const setAt = (i: number, raw: string) => {
    const typed = raw.replace(/\D/g, "");
    if (!typed) {
      onChange(digits.map((d, j) => (j === i ? "" : d)).join("").trimEnd());
      return;
    }
    // Paste or autofill fills the following boxes.
    const next = [...digits];
    typed
      .slice(0, length - i)
      .split("")
      .forEach((c, k) => (next[i + k] = c));
    onChange(next.join(""));
    refs.current[Math.min(i + typed.length, length - 1)]?.focus();
  };
  return (
    <div className="flex justify-between gap-[8px]" role="group" aria-label="Verification code">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={d}
          onChange={(e) => setAt(i, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !d && i > 0) refs.current[i - 1]?.focus();
            if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
            if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
          }}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          autoFocus={autoFocus && i === 0}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid}
          className="h-[56px] w-full min-w-0 max-w-[64px] rounded-[8px] border border-line bg-white text-center text-[22px] font-semibold text-ink outline-none transition focus:border-gold aria-[invalid=true]:border-[#DC6B4A]"
        />
      ))}
    </div>
  );
}

/** Round icon badge used at the top of the email/status screens. */
export function StatusIcon({ children }: { children: React.ReactNode }) {
  return <span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#F5EEDC] text-gold">{children}</span>;
}
