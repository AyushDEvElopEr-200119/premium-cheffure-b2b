import Link from "next/link";
import { ArrowRight, Route } from "lucide-react";
import { ArrowButton, Container, GoldButton, SectionHeading } from "./ui";
import { BrandMark } from "./BrandMark";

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

export function Routes() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-black py-20">
      <BrandMark className="pointer-events-none absolute -right-24 -top-16 w-[520px] text-white/[0.05]" />
      <Container className="relative">
        <SectionHeading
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

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => (
            <Link
              key={`${r.from}-${r.to}`}
              href="#book"
              className="flex items-center gap-3 rounded-xl bg-[#1d1d1d] px-4 py-3.5 transition hover:bg-[#262626]"
            >
              <Route size={16} className="shrink-0 text-white/70" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-white">{r.from}</p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-white/50">
                  <ArrowRight size={10} className="text-gold" /> {r.to}
                  <span className="ml-1">~{r.mins} min</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[22px] font-semibold leading-none text-gold">£{r.price}</p>
                <p className="mt-1 text-[9px] text-white/40">from</p>
              </div>
            </Link>
          ))}
        </div>

        <GoldButton href="#book" className="mt-8">
          Select your pickup point
        </GoldButton>
      </Container>
    </section>
  );
}
