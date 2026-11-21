export function GooglePlayBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href="#"
      aria-label="Get it on Google Play"
      className={`inline-flex items-center gap-2 rounded-md border border-white/30 bg-black px-2.5 py-1.5 text-white ${className}`}
    >
      <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden>
        <path d="M0 1v16l8.5-8z" fill="#34A853" />
        <path d="M0 1l11.2 6.4L8.5 9z" fill="#4285F4" />
        <path d="M0 17l11.2-6.4L8.5 9z" fill="#EA4335" />
        <path d="M11.2 7.4 15 9.6l-3.8 2.1L8.5 9z" fill="#FBBC04" />
      </svg>
      <span className="leading-none">
        <span className="block text-[7px] uppercase">Get it on</span>
        <span className="block text-[13px] font-medium">Google Play</span>
      </span>
    </a>
  );
}

export function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href="#"
      aria-label="Download on the App Store"
      className={`inline-flex items-center gap-2 rounded-md border border-white/30 bg-black px-2.5 py-1.5 text-white ${className}`}
    >
      <svg width="15" height="18" viewBox="0 0 384 512" fill="currentColor" aria-hidden>
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
      <span className="leading-none">
        <span className="block text-[7px]">Download on the</span>
        <span className="block text-[13px] font-medium">App Store</span>
      </span>
    </a>
  );
}
