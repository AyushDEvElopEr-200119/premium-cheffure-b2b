import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-1.5" aria-label="Premium Transfers home">
      <svg width="26" height="30" viewBox="0 0 26 30" fill="none" aria-hidden>
        <path
          d="M13 1.5C6.6 1.5 1.5 6.6 1.5 12.9c0 8.3 11.5 15.6 11.5 15.6s11.5-7.3 11.5-15.6C24.5 6.6 19.4 1.5 13 1.5Z"
          stroke="#C9A24A"
          strokeWidth="2.2"
        />
        <circle cx="13" cy="12.6" r="5.2" stroke="#C9A24A" strokeWidth="2.2" />
        <path d="M13 12.6 17 17" stroke="#C9A24A" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[17px] tracking-wide ${light ? "text-gold" : "text-gold"}`}>PREMIUM</span>
        <span className="font-serif text-[7.5px] tracking-[0.42em] text-gold">TRANSFERS</span>
      </span>
    </Link>
  );
}
