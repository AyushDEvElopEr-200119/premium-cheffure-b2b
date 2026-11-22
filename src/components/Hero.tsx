"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarDays, Clock3, Hourglass, Plus, Route, ShieldCheck, UserRound, X } from "lucide-react";
import { images } from "@/lib/images";
import { Container } from "./ui";

type Mode = "One-way" | "Hourly" | "Multiday";
const MAX_STOPS = 2;
const modes: { m: Mode; w: number }[] = [
  { m: "One-way", w: 90 },
  { m: "Hourly", w: 120 },
  { m: "Multiday", w: 88 },
];

const label = "block text-[9px] font-semibold uppercase leading-[12px] tracking-[0.1em] text-[#DADADA]";
const value =
  "mt-px block w-full appearance-none bg-transparent text-[14px] leading-[20px] tracking-[-0.01em] text-white outline-none placeholder:text-white/50 [color-scheme:dark]";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${d} ${MONTHS[m - 1]} ${y}` : iso;
};
const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  return `${String(((h + 11) % 12) + 1).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

/**
 * Shows the value as in the design ("14 Aug 2026", "09:30 AM") and switches to the
 * native date/time picker while focused.
 */
function PickerField({ id, kind, initial, className }: { id: string; kind: "date" | "time"; initial: string; className: string }) {
  const [raw, setRaw] = useState(initial);
  const [editing, setEditing] = useState(false);
  const fmt = kind === "date" ? fmtDate : fmtTime;
  return (
    <input
      id={id}
      data-value={raw}
      type={editing ? kind : "text"}
      className={className}
      value={editing ? raw : fmt(raw)}
      onFocus={() => setEditing(true)}
      onBlur={() => setEditing(false)}
      onChange={(e) => editing && setRaw(e.target.value)}
      readOnly={!editing}
    />
  );
}

function Row({ icon, children, last = false }: { icon: React.ReactNode; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`flex ${last ? "" : "border-b border-white/15 pb-[23px]"}`}>
      <span className="mt-[6px] w-[34px] shrink-0 text-white/60">{icon}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function BookingWidget() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("One-way");
  const [stops, setStops] = useState<number[]>([]);
  const [returnTrip, setReturnTrip] = useState(false);

  /** "Multiday" opens the multi-day planner, carrying over what's already filled in. */
  const selectMode = (m: Mode) => {
    if (m !== "Multiday") return setMode(m);
    const q = new URLSearchParams();
    const pickup = (document.getElementById("pickup") as HTMLInputElement | null)?.value;
    const pax = (document.getElementById("pax") as HTMLSelectElement | null)?.value.split("-")[0];
    if (pickup) q.set("pickup", pickup);
    if (pax) q.set("pax", pax);
    router.push(`/booking/multi-day?${q.toString()}`);
  };

  /** One-way "Get Pricing" opens vehicle selection with the journey details. */
  const getPricing = () => {
    if (mode !== "One-way") return;
    const val = (id: string) => (document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null)?.value.trim() ?? "";
    const raw = (id: string) => (document.getElementById(id) as HTMLInputElement | null)?.dataset.value ?? "";
    const pickup = val("pickup");
    const dropoff = val("dropoff");
    if (!pickup || !dropoff) {
      document.getElementById(pickup ? "dropoff" : "pickup")?.focus();
      return;
    }
    const [pax, bags] = val("pax").split("-");
    const q = new URLSearchParams({ pickup, dropoff, date: raw("date"), time: raw("time"), pax, bags });
    stops.forEach((id) => {
      const stop = val(`stop-${id}`);
      if (stop) q.append("stop", stop);
    });
    if (returnTrip) q.set("return", "1");
    router.push(`/booking/transfer?${q.toString()}`);
  };

  return (
    <div id="book" className="w-full max-w-[358px]">
      {/* Mode tabs: design 318x36 at (1086,150) */}
      <div className="mx-auto flex h-[36px] w-[318px] items-center rounded-[18px] border border-white/40 bg-white/[0.08] px-[3px] backdrop-blur-[20px]">
        {modes.map(({ m, w }) => (
          <button
            key={m}
            type="button"
            onClick={() => selectMode(m)}
            style={{ width: w }}
            className={`h-[28px] rounded-[14px] text-[12px] font-medium tracking-[-0.01em] text-white transition ${
              mode === m ? "border border-white/10 bg-white/25" : "border border-transparent hover:bg-white/10"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Card: design 357x452 at (1066.5,198.5), radius 19.5 */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          getPricing();
        }}
        className="relative mt-[12px] rounded-[20px] border border-white bg-white/[0.08] px-[29px] pb-[34px] pt-[34px] backdrop-blur-[30px]"
      >
        <Row icon={<ShieldCheck size={18} />}>
          <label className={label} htmlFor="pickup">Pickup</label>
          <input id="pickup" className={value} defaultValue="Heathrow Airport, T5" />
        </Row>
        {stops.length < MAX_STOPS && (
          <button
            type="button"
            onClick={() => setStops((s) => [...s, Date.now()])}
            className="absolute left-[230px] top-[77px] z-10 flex h-[26px] w-[97px] items-center justify-center gap-[6px] rounded-[13px] bg-[#E7E6E4] text-[12px] font-medium text-ink"
          >
            <Plus size={13} strokeWidth={1.6} /> Add Stop
          </button>
        )}

        {stops.map((id, i) => (
          <div key={id} className="pt-[23px]">
            <Row icon={<Route size={18} />}>
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <label className={label} htmlFor={`stop-${id}`}>Stop {i + 1}</label>
                  <input id={`stop-${id}`} className={value} placeholder="Add a stop" autoFocus />
                </div>
                <button
                  type="button"
                  aria-label={`Remove stop ${i + 1}`}
                  onClick={() => setStops((s) => s.filter((x) => x !== id))}
                  className="mt-[4px] flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-white/60 transition hover:bg-white/15 hover:text-white"
                >
                  <X size={14} strokeWidth={1.8} />
                </button>
              </div>
            </Row>
          </div>
        ))}

        <div className="pt-[23px]">
          {mode === "Hourly" ? (
            <Row icon={<Hourglass size={18} />}>
              <label className={label} htmlFor="duration">Duration</label>
              <select id="duration" className={value} defaultValue="3">
                {[2, 3, 4, 5, 6, 8, 10, 12].map((h) => (
                  <option key={h} value={h} className="text-ink">{h} hours</option>
                ))}
              </select>
            </Row>
          ) : (
            <Row icon={<Route size={18} />}>
              <label className={label} htmlFor="dropoff">Dropoff</label>
              <input id="dropoff" className={value} defaultValue="The Savoy Hotel, London" />
            </Row>
          )}
        </div>

        <div className="flex border-b border-white/15 pb-[23px] pt-[23px]">
          <div className="flex w-[149px] border-r border-white/15">
            <span className="mt-[6px] w-[32px] shrink-0 text-white/60"><CalendarDays size={18} /></span>
            <div className="min-w-0 flex-1 pr-2">
              <label className={label} htmlFor="date">{mode === "Multiday" ? "From" : "Date"}</label>
              <PickerField id="date" kind="date" initial="2026-08-14" className={`${value} !text-[13px] font-medium`} />
            </div>
          </div>
          <div className="flex flex-1 pl-[16px]">
            <span className="mt-[6px] w-[32px] shrink-0 text-white/60"><Clock3 size={18} /></span>
            <div className="min-w-0 flex-1">
              <label className={label} htmlFor="time">Time</label>
              <PickerField id="time" kind="time" initial="09:30" className={`${value} !text-[13px] font-medium`} />
            </div>
          </div>
        </div>

        {mode === "Multiday" && (
          <div className="border-b border-white/15 pt-[23px]">
            <Row icon={<CalendarDays size={18} />}>
              <label className={label} htmlFor="until">Until</label>
              <PickerField id="until" kind="date" initial="2026-08-17" className={value} />
            </Row>
          </div>
        )}

        <div className="pt-[23px]">
          <Row icon={<UserRound size={18} />} last>
            <label className={label} htmlFor="pax">Passengers</label>
            <select id="pax" className={value} defaultValue="2-2">
              <option value="1-1" className="text-ink">1 Pax · 1 Bag</option>
              <option value="2-2" className="text-ink">2 Pax · 2 Bags</option>
              <option value="3-3" className="text-ink">3 Pax · 3 Bags</option>
              <option value="4-4" className="text-ink">4 Pax · 4 Bags</option>
              <option value="7-7" className="text-ink">7 Pax · 7 Bags</option>
            </select>
          </Row>
        </div>

        <div className="mt-[23px] flex h-[20px] items-center justify-between">
          <span className={label}>Add Return</span>
          <button
            type="button"
            role="switch"
            aria-checked={returnTrip}
            aria-label="Add return journey"
            onClick={() => setReturnTrip((v) => !v)}
            className={`relative h-[20px] w-[32px] rounded-[10px] transition ${returnTrip ? "bg-gold" : "bg-[#95959B]"}`}
          >
            <span
              className={`absolute top-[2px] h-[16px] w-[16px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,0.12)] transition-all ${
                returnTrip ? "left-[14px]" : "left-[2px]"
              }`}
            />
          </button>
        </div>

        <button
          type="submit"
          className="mt-[24px] h-[44px] w-full rounded-[22px] bg-gold text-[16px] font-semibold text-white transition hover:bg-gold-hover"
        >
          Get Pricing
        </button>
      </form>
    </div>
  );
}

function Ratings() {
  return (
    <div className="relative flex h-[54px] w-[286px] items-start bg-[radial-gradient(143px_167.888px_at_143px_27px,rgba(0,0,0,0.89),rgba(0,0,0,0))]">
      <span className="absolute left-0 top-[15px] flex h-[24px] w-[24px] items-center justify-center rounded-full bg-white">
        <svg width="14" height="14" viewBox="0 0 48 48" aria-hidden>
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.5 5.8c4.4-4 6.8-10 6.8-17.2z" />
          <path fill="#FBBC05" d="M10.5 28.5c-.5-1.4-.8-2.9-.8-4.5s.3-3.1.8-4.5l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.2z" />
          <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.7l-7.9 6.2C6.6 42.6 14.6 48 24 48z" />
        </svg>
      </span>
      <div className="absolute left-[32px] top-[12px] whitespace-nowrap text-white">
        <p className="text-[12px] font-medium leading-[14px] tracking-[0.08em]">★★★★★ 4.9</p>
        <p className="mt-[3px] text-[10px] leading-[12px] text-[#CCCCCC]">Google Reviews</p>
      </div>
      <span className="absolute left-[142px] top-[13px] h-[28px] w-px bg-white/30" />
      <span className="absolute left-[175px] top-[15px] flex h-[24px] w-[24px] items-center justify-center rounded-[4px] bg-[#00B16E] text-[13px] text-white">★</span>
      <div className="absolute left-[207px] top-[12px] whitespace-nowrap text-white">
        <p className="text-[12px] font-medium leading-[14px] tracking-[0.08em]">★★★★★ 4.8</p>
        <p className="mt-[3px] text-[10px] leading-[12px] text-[#CCCCCC]">Trustpilot</p>
      </div>
    </div>
  );
}

const features = [
  {
    label: "All-Inclusive Fixed Rates",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M6.9 1.2 3.6 2.4c-.8.3-1.4 1.2-1.4 2v4.9c0 .8.5 1.8 1.1 2.3l2.8 2.1c.9.7 2.5.7 3.4 0l2.8-2.1c.6-.5 1.1-1.5 1.1-2.3V4.4c0-.8-.6-1.7-1.4-2L8.8 1.2c-.5-.2-1.4-.2-1.9 0Z" stroke="#C9A036" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="m5.8 7.6 1.1 1.1 2.8-2.8" stroke="#C9A036" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Complimentary Flight Tracking",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="#C9A036" aria-hidden>
        <path d="M8 1.3c.6 0 1 .5 1 1.2v3.3l4.6 2.7c.3.2.4.5.4.8v1l-5-1.5v2.6l1.5 1.1v1.2L8 13l-2.5.7v-1.2L7 11.4V8.8L2 10.3v-1c0-.3.1-.6.4-.8L7 5.8V2.5c0-.7.4-1.2 1-1.2Z" />
      </svg>
    ),
  },
  {
    label: "Free Changes Up To 24 Hours",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <circle cx="8" cy="8" r="6.7" stroke="#C9A036" strokeWidth="1.2" />
        <path d="m5.2 8.1 1.9 1.9 3.8-3.8" stroke="#C9A036" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-8 pt-24 lg:min-h-[720px] lg:pb-[25px] lg:pt-0">
      {/* Hero is 720px by default and grows when stops make the booking card taller. */}
      {/* Design: image box (-7,-19) 1615x902, clipped to 720px */}
      <div className="absolute -z-10 inset-0 lg:inset-auto lg:left-[-7px] lg:top-[-19px] lg:h-[902px] lg:w-[calc(100%+15px)]">
        {images.hero && (
          <Image src={images.hero} alt="Chauffeur-driven passenger in a luxury car" fill priority sizes="100vw" className="object-cover" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.2)_90%)]" />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/30 lg:hidden" />

      <Container className="relative flex flex-col gap-10 lg:block">
        <div className="text-white lg:absolute lg:left-[72px] lg:top-[241px]">
          <h1 className="text-[38px] font-light uppercase leading-[44px] tracking-[0.05em] sm:text-[50px] sm:leading-[58px]">
            Your luxury
            <br />
            ride, <strong className="font-bold">booked</strong>
            <br />
            in minutes
          </h1>
        </div>
        <div className="lg:absolute lg:left-[72px] lg:top-[444px]">
          <Ratings />
        </div>
        <div className="flex justify-center lg:ml-auto lg:mr-[16px] lg:block lg:w-[358px] lg:pt-[150px]">
          <BookingWidget />
        </div>
        <ul className="flex flex-wrap justify-center gap-x-[50px] gap-y-2 text-[13px] font-medium leading-[20px] tracking-[-0.02em] text-white/85 lg:mt-[23px]">
          {features.map((f) => (
            <li key={f.label} className="flex items-center gap-[9px]">
              {f.icon}
              {f.label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
