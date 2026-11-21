"use client";

import { useState } from "react";
import { ArrowUpDown, BadgeCheck, CalendarDays, CircleCheck, Clock, Hourglass, MapPin, Plane, Plus, Users } from "lucide-react";
import { images } from "@/lib/images";
import { Container, Photo } from "./ui";

type Mode = "One-way" | "Hourly" | "Multiday";

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex items-center gap-3 py-3.5">
      <span className="text-white/60">{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/50">{label}</span>
        {children}
      </span>
    </label>
  );
}

const inputCls =
  "w-full bg-transparent text-[13px] text-white placeholder:text-white/50 outline-none [color-scheme:dark]";

function BookingWidget() {
  const [mode, setMode] = useState<Mode>("One-way");
  const [stops, setStops] = useState<string[]>([]);
  const [returnTrip, setReturnTrip] = useState(false);

  return (
    <div id="book" className="w-full max-w-[360px]">
      <div className="mx-auto mb-2 flex w-fit rounded-full border border-white/25 bg-white/15 p-1 backdrop-blur-md">
        {(["One-way", "Hourly", "Multiday"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded-full px-5 py-1.5 text-[12px] font-medium transition ${
              mode === m ? "bg-white/90 text-ink" : "text-white/90 hover:text-white"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="rounded-2xl border border-white/25 bg-gradient-to-b from-white/20 to-black/40 px-5 pb-5 pt-1 shadow-2xl backdrop-blur-xl"
      >
        <div className="divide-y divide-white/15">
          <div className="relative">
            <Field icon={<MapPin size={16} />} label="Pickup">
              <input className={inputCls} defaultValue="Heathrow Airport, T5" aria-label="Pickup location" />
            </Field>
            <button
              type="button"
              onClick={() => setStops((s) => [...s, ""])}
              className="absolute -bottom-3 right-0 z-10 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-ink shadow"
            >
              <Plus size={11} /> Add Stop
            </button>
          </div>

          {stops.map((_, i) => (
            <Field key={i} icon={<MapPin size={16} />} label={`Stop ${i + 1}`}>
              <input className={inputCls} placeholder="Add a stop" aria-label={`Stop ${i + 1}`} />
            </Field>
          ))}

          {mode === "Hourly" ? (
            <Field icon={<Hourglass size={16} />} label="Duration">
              <select className={inputCls} defaultValue="3">
                {[2, 3, 4, 5, 6, 8, 10, 12].map((h) => (
                  <option key={h} value={h} className="text-ink">
                    {h} hours
                  </option>
                ))}
              </select>
            </Field>
          ) : (
            <Field icon={<ArrowUpDown size={16} />} label="Dropoff">
              <input className={inputCls} defaultValue="The Savoy Hotel, London" aria-label="Dropoff location" />
            </Field>
          )}

          <div className="grid grid-cols-2 gap-4">
            <Field icon={<CalendarDays size={16} />} label={mode === "Multiday" ? "From" : "Date"}>
              <input type="date" className={inputCls} defaultValue="2026-08-14" />
            </Field>
            <Field icon={<Clock size={16} />} label="Time">
              <input type="time" className={inputCls} defaultValue="09:30" />
            </Field>
          </div>

          {mode === "Multiday" && (
            <Field icon={<CalendarDays size={16} />} label="Until">
              <input type="date" className={inputCls} defaultValue="2026-08-17" />
            </Field>
          )}

          <Field icon={<Users size={16} />} label="Passengers">
            <select className={inputCls} defaultValue="2-2">
              <option value="1-1" className="text-ink">1 Pax · 1 Bag</option>
              <option value="2-2" className="text-ink">2 Pax · 2 Bags</option>
              <option value="3-3" className="text-ink">3 Pax · 3 Bags</option>
              <option value="4-4" className="text-ink">4 Pax · 4 Bags</option>
              <option value="7-7" className="text-ink">7 Pax · 7 Bags</option>
            </select>
          </Field>
        </div>

        {mode === "One-way" && (
          <div className="flex items-center justify-between py-3">
            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/60">Add Return</span>
            <button
              type="button"
              role="switch"
              aria-checked={returnTrip}
              aria-label="Add return journey"
              onClick={() => setReturnTrip((v) => !v)}
              className={`relative h-5 w-9 rounded-full transition ${returnTrip ? "bg-gold" : "bg-white/25"}`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${
                  returnTrip ? "left-[18px]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        )}

        <button
          type="submit"
          className="mt-2 w-full rounded-full bg-gold py-3 text-sm font-semibold text-white transition hover:bg-gold-dark"
        >
          Get Pricing
        </button>
      </form>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black pt-24 lg:min-h-[650px]">
      <Photo
        src={images.hero}
        alt="Chauffeur-driven passenger in a luxury car"
        className="!absolute inset-0 -z-10"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/20 to-black/30" />

      <Container className="grid items-center gap-10 pb-10 pt-6 lg:grid-cols-[1fr_360px] lg:pb-6 lg:pt-14">
        <div className="text-white">
          <h1 className="text-[40px] font-light uppercase leading-[1.1] tracking-wide md:text-[48px]">
            Your luxury
            <br />
            ride, <strong className="font-bold">booked</strong>
            <br />
            in minutes
          </h1>

          <div className="mt-8 inline-flex items-center gap-5 rounded-lg bg-gradient-to-r from-black/70 to-black/0 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-bold text-[#4285F4]">
                G
              </span>
              <div className="leading-tight">
                <p className="text-[11px]">★★★★★ 4.9</p>
                <p className="text-[9px] text-white/60">Google Reviews</p>
              </div>
            </div>
            <span className="h-7 w-px bg-white/25" />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-[#00b67a] text-xs">★</span>
              <div className="leading-tight">
                <p className="text-[11px]">★★★★★ 4.8</p>
                <p className="text-[9px] text-white/60">Trustpilot</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <BookingWidget />
        </div>
      </Container>

      <Container className="flex flex-wrap justify-center gap-x-10 gap-y-2 pb-6 text-[12px] text-white/85">
        <span className="flex items-center gap-2">
          <CircleCheck size={14} className="text-gold" /> All-Inclusive Fixed Rates
        </span>
        <span className="flex items-center gap-2">
          <Plane size={14} className="text-gold" /> Complimentary Flight Tracking
        </span>
        <span className="flex items-center gap-2">
          <BadgeCheck size={14} className="text-gold" /> Free Changes Up To 24 Hours
        </span>
      </Container>
    </section>
  );
}
