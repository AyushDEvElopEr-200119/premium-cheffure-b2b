"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BatteryCharging, ChevronLeft, ChevronRight, GlassWater, Shield, Smartphone, SprayCan, Wind } from "lucide-react";
import { images } from "@/lib/images";
import { ArrowButton, Container, Photo, SectionHeading } from "./ui";

const amenities = [
  { icon: BatteryCharging, label: "Charging Cable" },
  { icon: Smartphone, label: "iOS & Android" },
  { icon: SprayCan, label: "Wipes & Sanitiser" },
  { icon: Wind, label: "Oshibory Towel" },
  { icon: Shield, label: "Privacy Glass" },
  { icon: GlassWater, label: "Champagne on Request" },
];

const vehicles = [
  { name: "Rolls-Royce Phantom", seats: 3, bags: 2, price: 195, tag: "Luxury", img: images.fleet.phantom },
  { name: "Rolls-Royce Cullinan", seats: 4, bags: 3, price: 185, tag: "SUV", img: images.fleet.cullinan },
  { name: "Mercedes S Class S580", seats: 3, bags: 2, price: 85, tag: "Saloon", img: images.fleet.sClass },
  { name: "Range Rover LWB", seats: 4, bags: 3, price: 120, tag: "SUV", img: images.fleet.rangeRover },
  { name: "Mercedes V-Class", seats: 7, bags: 7, price: 95, tag: "Van", img: images.fleet.vClass },
  { name: "Mercedes Sprinter", seats: 16, bags: 16, price: 140, tag: "Minibus", img: images.fleet.sprinter },
];

export function Fleet() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const total = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05));
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section id="fleet" className="bg-white py-20">
      <Container>
        <SectionHeading
          eyebrow="Our Fleet"
          title="Select your vehicle"
          text="Every vehicle is professionally maintained, fully insured, and driven by vetted chauffeurs."
          action={<ArrowButton href="#fleet">View full fleet</ArrowButton>}
        />

        <ul className="mt-4 flex flex-wrap gap-2.5">
          {amenities.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[12px] text-ink shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cream text-gold">
                <Icon size={11} />
              </span>
              {label}
            </li>
          ))}
        </ul>

        <div className="relative mt-10">
          <button
            type="button"
            aria-label="Previous vehicles"
            onClick={() => go(-1)}
            className="absolute -left-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-white text-gold shadow-md md:flex xl:-left-16"
          >
            <ChevronLeft size={20} />
          </button>

          <div
            ref={track}
            onScroll={measure}
            className="no-scrollbar -mx-2 flex snap-x snap-mandatory overflow-x-auto px-2 pb-6"
          >
            {vehicles.map((v) => (
              <article
                key={v.name}
                className="w-full shrink-0 snap-start px-2 sm:w-1/2 lg:w-1/4"
              >
                <div className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                  <Photo src={v.img} alt={v.name} className="aspect-[4/3]" sizes="(max-width: 1024px) 50vw, 25vw" />
                  <div className="p-4">
                    <h3 className="text-[17px] font-semibold text-ink">{v.name}</h3>
                    <p className="mt-0.5 text-[12px] text-muted">
                      {v.seats} Seats · {v.bags} Large Bags
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-[14px] font-semibold text-gold">From £{v.price}/hr</p>
                      <span className="rounded-full bg-cream px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-gold">
                        {v.tag}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next vehicles"
            onClick={() => go(1)}
            className="absolute -right-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-white shadow-md md:flex xl:-right-16"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="mt-4 flex justify-center gap-1.5">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to page ${i + 1}`}
              onClick={() => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" })}
              className={`h-1.5 rounded-full transition-all ${i === page ? "w-6 bg-gold" : "w-1.5 bg-line"}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
