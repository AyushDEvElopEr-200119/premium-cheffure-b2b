"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { displayName, initials, signOut, useSession } from "@/lib/session";

/**
 * Header account control: the "Log in" button when signed out, the user's initials and
 * first name with a Sign out menu when signed in.
 */
export function AccountButton({ loginClassName, className = "" }: { loginClassName: string; className?: string }) {
  const session = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (!session)
    return (
      <Link href="/login" className={loginClassName}>
        Log in
      </Link>
    );

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex h-[38px] items-center gap-[8px] rounded-full border border-line bg-white pl-[4px] pr-[10px] text-[14px] font-medium text-ink transition hover:border-gold"
      >
        <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-gold text-[12px] font-semibold text-white">{initials(session)}</span>
        <span className="max-w-[110px] truncate">{displayName(session)}</span>
        <ChevronDown size={14} className={`transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-[46px] z-50 w-[240px] rounded-[12px] border border-line bg-white p-[8px] shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
          <div className="border-b border-line px-[10px] pb-[10px] pt-[6px]">
            <p className="text-[12px] text-muted">Signed in as</p>
            <p className="truncate text-[14px] font-medium text-ink">{session.email}</p>
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              signOut();
              setOpen(false);
            }}
            className="mt-[6px] flex w-full items-center gap-[8px] rounded-[8px] px-[10px] py-[8px] text-left text-[14px] text-ink hover:bg-[#F8F4EA]"
          >
            <LogOut size={15} className="text-muted" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}
