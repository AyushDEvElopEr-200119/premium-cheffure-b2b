import Link from "next/link";
import { ArrowButton, Container, GoldButton, SectionHeader } from "./ui";
import { BrandRings } from "./BrandRings";

const routes = [
  { from: "Heathrow T5", to: "Central London", mins: 45, price: 65 },
  { from: "Gatwick Airport", to: "City of London", mins: 60, price: 75 },
  { from: "Stansted Airport", to: "Canary Wharf", mins: 55, price: 85 },
  { from: "Heathrow Airport", to: "London Bridge", mins: 60, price: 90 },
  { from: "Luton Airport", to: "Kings Cross", mins: 50, price: 70 },
  { from: "Heathrow T2", to: "Mayfair", mins: 40, price: 60 },
  { from: "City Airport", to: "The Shard", mins: 20, price: 35 },
  { from: "Gatwick Airport", to: "Oxford Circus", mins: 75, price: 100 },
];

function RouteIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <g stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1.7 5.3c.7-2.9 5-2.9 5.7 0 .4 1.7-.7 3.1-1.6 4a1.6 1.6 0 0 1-2.4 0c-.9-.9-2-2.3-1.7-4Z" />
        <path d="M12.6 15.3c.7-2.9 5-2.9 5.7 0 .4 1.7-.7 3.1-1.6 4a1.6 1.6 0 0 1-2.4 0c-.9-.9-2-2.3-1.7-4Z" />
        <path d="M10 5.7h2.2c1.5 0 2.3 1.9 1.1 2.9l-6.6 5.8c-1.2 1-.4 2.9 1.1 2.9H10" />
        <path d="M4.6 5.8h0M15.4 15.8h0" />
      </g>
    </svg>
  );
}

export function Routes() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-black pb-[72px] pt-[71px]">
      {/* Design: 3 logo rings at x 1149, top of section, white @ 5% */}
      <BrandRings className="pointer-events-none absolute left-[calc(50%+349px)] top-0 hidden w-[466px] text-white opacity-5 lg:block" />
      <Container className="relative">
        <SectionHeader
          dark
          eyebrow="Popular Routes"
          title="Transparent, fixed pricing"
          text="Know exactly what you'll pay before you book. No surge pricing, no hidden fees."
          action={
            <ArrowButton href="#pricing" dark>
              View all routes
            </ArrowButton>
          }
        />

        <div className="mt-[29px] grid gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => (
            <Link
              key={`${r.from}-${r.to}`}
              href="#book"
              className="flex h-[79px] items-center rounded-[12px] bg-[#1F1F1F] pl-[20px] pr-[21px] transition hover:bg-[#262626]"
            >
              <RouteIcon />
              <div className="ml-[14px] min-w-0 flex-1">
                <p className="truncate text-[15px] font-medium leading-[20px] tracking-[-0.02em] text-white">{r.from}</p>
                <p className="mt-[5px] flex items-center gap-[6px] truncate text-[13px] leading-[18px] tracking-[-0.01em] text-[#999999]">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
                    <path d="M1 5h7.5M5.6 2 8.6 5 5.6 8" stroke="#B89433" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {r.to}
                  <span className="text-[12px] text-[#808080]"><span className="mx-[6px]">·</span>~{r.mins} min</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[22px] font-semibold leading-[26px] text-gold-dark">£{r.price}</p>
                <p className="mt-[4px] text-[10px] leading-[14px] text-[#808080]">from</p>
              </div>
            </Link>
          ))}
        </div>

        <GoldButton href="#book" className="mt-[28px] h-[44px] w-[228px] rounded-[8px] text-[16px] !font-medium !text-ink">
          Select your pickup point
        </GoldButton>
      </Container>
    </section>
  );
}
