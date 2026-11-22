type BadgeProps = { className?: string; small?: boolean };

/** Official-style store badges. Design sizes: 135x40 (app section) and 119x39 (footer). */
export function GooglePlayBadge({ className = "", small = false }: BadgeProps) {
  return (
    <a
      href="#"
      aria-label="Get it on Google Play"
      className={`inline-flex items-center rounded-[6px] border border-[#A6A6A6] bg-black text-white ${
        small ? "h-[40px] w-[120px] gap-[7px] pl-[8px]" : "h-[40px] w-[135px] gap-[9px] pl-[10px]"
      } ${className}`}
    >
      <svg width={small ? 20 : 22} height={small ? 22 : 24} viewBox="0 0 22 24" aria-hidden>
        <path d="M1 .8 12.7 12 1 23.2c-.4-.2-.6-.7-.6-1.2V2c0-.5.2-1 .6-1.2Z" fill="#00D2FF" />
        <path d="m16.6 15.9-3.9-3.9 3.9-3.9 4.4 2.5c1.3.7 1.3 2 0 2.7l-4.4 2.6Z" fill="#FFBD00" />
        <path d="M16.6 15.9 12.7 12 1 23.2c.4.4 1.1.5 1.9.1l13.7-7.4Z" fill="#FF3A44" />
        <path d="M16.6 8.1 2.9.7C2.1.3 1.4.4 1 .8L12.7 12l3.9-3.9Z" fill="#00F076" />
      </svg>
      <span className="leading-none">
        <span className={`block uppercase ${small ? "text-[7px]" : "text-[8px]"}`}>Get it on</span>
        <span className={`mt-[2px] block font-medium tracking-[-0.01em] ${small ? "text-[14px]" : "text-[16px]"}`}>Google Play</span>
      </span>
    </a>
  );
}

export function AppStoreBadge({ className = "", small = false }: BadgeProps) {
  return (
    <a
      href="#"
      aria-label="Download on the App Store"
      className={`inline-flex items-center rounded-[6px] border border-[#A6A6A6] bg-black text-white ${
        small ? "h-[40px] w-[120px] gap-[6px] pl-[9px]" : "h-[40px] w-[135px] gap-[7px] pl-[11px]"
      } ${className}`}
    >
      <svg width={small ? 18 : 20} height={small ? 22 : 24} viewBox="0 0 384 512" fill="currentColor" aria-hidden>
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      <span className="leading-none">
        <span className={`block ${small ? "text-[7px]" : "text-[8px]"}`}>Download on the</span>
        <span className={`mt-[2px] block font-medium tracking-[-0.02em] ${small ? "text-[15px]" : "text-[17px]"}`}>App Store</span>
      </span>
    </a>
  );
}
