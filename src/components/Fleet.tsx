"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { images } from "@/lib/images";
import { ArrowButton, Container, Photo, SectionHeader } from "./ui";

const amenityIcon = (d: string) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C5A55A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const amenities = [
  { label: "Charging Cable", icon: amenityIcon("M13 2 4 14h7l-1 8 9-12h-7l1-8Z") },
  { label: "iOS & Android", icon: amenityIcon("M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm4 16h2") },
  { label: "Wipes & Sanitiser", icon: amenityIcon("M12 2.7s6 6.6 6 11.3a6 6 0 0 1-12 0c0-4.7 6-11.3 6-11.3Z") },
  { label: "Oshibory Towel", icon: amenityIcon("M5 4h14v4H5zM8 8v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8") },
  { label: "Privacy Glass", icon: amenityIcon("M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm1 9L21 3") },
  { label: "Champagne on Request", icon: amenityIcon("M8 2h8l-1 7a3 3 0 0 1-6 0L8 2Zm4 10v8m-4 0h8") },
];

const vehicles = [
  { name: "Rolls-Royce Phantom", seats: 3, bags: 2, price: 195, tag: "Luxury", img: images.fleet.phantom },
  { name: "Rolls-Royce Cullinan", seats: 4, bags: 3, price: 185, tag: "SUV", img: images.fleet.cullinan },
  { name: "Mercedes S Class S580", seats: 3, bags: 2, price: 85, tag: "Saloon", img: images.fleet.sClass },
  { name: "Range Rover LWB", seats: 4, bags: 3, price: 120, tag: "SUV", img: images.fleet.rangeRover },
  { name: "Mercedes V-Class", seats: 7, bags: 7, price: 95, tag: "Van", img: images.business.van },
  { name: "Mercedes Minibus", seats: 16, bags: 16, price: 140, tag: "Minibus", img: images.business.minibus },
  { name: "Mercedes S-Class", seats: 3, bags: 2, price: 80, tag: "Saloon", img: images.business.saloon },
];

function CircleArrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path d={dir === "right" ? "m9.7 14.5 3.5-3.5-3.5-3.5" : "m12.3 14.5-3.5-3.5 3.5-3.5"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Fleet() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  /** One "page" per card step, so 7 cars with 4 visible = 4 dots (as in the design). */
  const step = () => {
    const el = track.current;
    const card = el?.querySelector("article");
    return card ? card.getBoundingClientRect().width + 20 : 325;
  };

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const s = step();
    const total = Math.max(1, Math.round((el.scrollWidth - el.clientWidth) / s) + 1);
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / s)));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir: number) => track.current?.scrollBy({ left: dir * step(), behavior: "smooth" });

  return (
    <section id="fleet" className="overflow-x-clip bg-white pb-[72px] pt-[56px] md:pt-[71px]">
      <Container>
        <SectionHeader
          eyebrow="Our Fleet"
          title="Select your vehicle"
          text="Every vehicle is professionally maintained, fully insured, and driven by vetted chauffeurs."
          action={<ArrowButton href="#fleet">View full fleet</ArrowButton>}
        />

        <ul className="mt-[13px] flex flex-wrap gap-[12px]">
          {amenities.map(({ icon, label }) => (
            <li
              key={label}
              className="flex h-[48px] items-center gap-[9px] rounded-[24px] border border-line-2 bg-white pl-[13px] pr-[16px] text-[13px] font-medium tracking-[-0.01em] text-[#3D3833] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
            >
              <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-cream-2">{icon}</span>
              {label}
            </li>
          ))}
        </ul>

        <div className="relative mt-[36px]">
          <button
            type="button"
            aria-label="Previous vehicles"
            onClick={() => go(-1)}
            className="absolute left-[-20px] top-[162px] z-10 hidden min-[1440px]:left-[-72px] h-[52px] w-[52px] items-center justify-center rounded-full border border-line-2 bg-white text-gold-soft shadow-[0_2px_8px_rgba(0,0,0,0.08)] xl:flex"
          >
            <CircleArrow dir="left" />
          </button>

          <div ref={track} onScroll={measure} className="no-scrollbar -my-[16px] flex snap-x snap-mandatory gap-[20px] overflow-x-auto py-[16px]">
            {vehicles.map((v) => (
              <article
                key={v.name}
                className="w-[calc(100%-8px)] shrink-0 snap-start overflow-hidden rounded-[20px] border border-[#EFEFED] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.1)] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]"
              >
                <Photo src={v.img} alt={v.name} className="h-[240px]" sizes="(max-width: 1024px) 50vw, 305px" />
                <div className="px-[24px] pb-[23px] pt-[24px]">
                  <h3 className="text-[19px] font-semibold leading-[24px] text-ink">{v.name}</h3>
                  <p className="mt-[4px] text-[13px] leading-[18px] text-stone">
                    {v.seats} Seats · {v.bags} Large Bags
                  </p>
                  <div className="mt-[15px] flex h-[26px] items-center justify-between">
                    <p className="text-[15px] font-semibold leading-[20px] text-gold-soft">From £{v.price}/hr</p>
                    <span className="flex h-[26px] items-center rounded-[13px] bg-cream-2 px-[12px] text-[11px] font-medium uppercase text-gold-soft">
                      {v.tag}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next vehicles"
            onClick={() => go(1)}
            className="absolute right-[-20px] top-[162px] z-10 hidden min-[1440px]:right-[-72px] h-[52px] w-[52px] items-center justify-center rounded-full bg-gold-soft text-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] xl:flex"
          >
            <CircleArrow dir="right" />
          </button>
        </div>

        <div className="mt-[36px] flex justify-center gap-[8px]">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to position ${i + 1}`}
              onClick={() => track.current?.scrollTo({ left: i * step(), behavior: "smooth" })}
              className={`h-[8px] rounded-[4px] transition-all ${i === page ? "w-[28px] bg-gold-soft" : "w-[8px] bg-[#DADADA]"}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
