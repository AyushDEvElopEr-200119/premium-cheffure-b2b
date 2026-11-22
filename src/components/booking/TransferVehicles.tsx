"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Armchair,
  ArrowRight,
  Briefcase,
  CircleCheck,
  CircleChevronDown,
  Clock3,
  DoorOpen,
  Droplet,
  EyeOff,
  Flame,
  Info,
  Leaf,
  Lock,
  Luggage,
  Minus,
  Plus,
  Shield,
  Snowflake,
  Speaker,
  Star,
  Sun,
  Thermometer,
  Usb,
  UserRound,
  Wifi,
  Wine,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { gbp } from "@/lib/pricing";
import {
  TRANSFER_FLEET,
  TRANSFER_GALLERY,
  loadTransfer,
  saveTransfer,
  type FeatureIcon,
  type TransferCategory,
  type TransferDraft,
  type TransferVehicle,
} from "@/lib/transfers";
import { Photo } from "@/components/ui";
import { BookingStepper, TRANSFER_STEPS } from "./BookingChrome";
import { TransferSummary } from "./TransferSummary";

/* Values from the 1600px one-way "Vehicle Selection" design. */

const ICONS: Record<FeatureIcon, LucideIcon> = {
  wifi: Wifi,
  water: Droplet,
  glass: EyeOff,
  usb: Usb,
  seat: UserRound,
  leather: Armchair,
  space: Plus,
  ac: Snowflake,
  comfort: CircleCheck,
  roof: Sun,
  heat: Flame,
  audio: Speaker,
  eco: Leaf,
  bolt: Zap,
  star: Star,
  lounge: Armchair,
  climate: Thermometer,
  doors: DoorOpen,
  luggage: Luggage,
  bar: Wine,
  divider: EyeOff,
  shield: Shield,
  lock: Lock,
  driver: UserRound,
};

const FILTERS: { label: string; match: TransferCategory | null }[] = [
  { label: "All", match: null },
  { label: "Saloons", match: "Saloon" },
  { label: "SUV", match: "SUV" },
  { label: "Van", match: "Van" },
  { label: "Special", match: "Special" },
];

type Sort = "price-asc" | "price-desc" | "capacity";
const SORTS: { id: Sort; label: string }[] = [
  { id: "price-asc", label: "Price (Low to High)" },
  { id: "price-desc", label: "Price (High to Low)" },
  { id: "capacity", label: "Passenger Capacity" },
];

const MAX_QTY = 6;

/** Reads a fresh search from the hero's query string; falls back to the saved draft. */
function draftFromQuery(q: URLSearchParams): TransferDraft | null {
  const pickup = q.get("pickup");
  const dropoff = q.get("dropoff");
  if (!pickup || !dropoff) return null;
  const num = (k: string, d: number) => Math.max(1, Number(q.get(k)) || d);
  return {
    kind: "one-way",
    pickup,
    dropoff,
    stops: q.getAll("stop").filter(Boolean),
    date: /^\d{4}-\d{2}-\d{2}$/.test(q.get("date") ?? "") ? (q.get("date") as string) : new Date().toISOString().slice(0, 10),
    time: /^\d{2}:\d{2}$/.test(q.get("time") ?? "") ? (q.get("time") as string) : "09:00",
    passengers: num("pax", 1),
    bags: num("bags", 1),
    returnTrip: q.get("return") === "1",
  };
}

function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="flex items-center gap-[10px]" role="group" aria-label={label}>
      <button
        type="button"
        aria-label={`Fewer ${label.toLowerCase()}`}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className="flex h-[20px] w-[20px] items-center justify-center rounded-[4px] border border-line bg-white text-ink transition hover:border-gold disabled:text-line disabled:hover:border-line"
      >
        <Minus size={11} strokeWidth={2.2} />
      </button>
      <span className="w-[10px] text-center text-[14px] font-medium text-ink" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        aria-label={`More ${label.toLowerCase()}`}
        disabled={value >= MAX_QTY}
        onClick={() => onChange(value + 1)}
        className="flex h-[20px] w-[20px] items-center justify-center rounded-[4px] border border-gold bg-white text-gold transition hover:bg-[#F8F4EA] disabled:border-line disabled:text-line"
      >
        <Plus size={11} strokeWidth={2.2} />
      </button>
    </div>
  );
}

function Specs({ v }: { v: TransferVehicle }) {
  return (
    <p className="mt-[6px] flex items-center gap-[10px] text-[12px] text-muted">
      <span className="flex items-center gap-[4px] rounded-full bg-[#F5F5F4] px-[8px] py-[1px]">
        <UserRound size={11} /> {v.pax} Pax
      </span>
      <span className="flex items-center gap-[4px] rounded-full bg-[#F5F5F4] px-[8px] py-[1px]">
        <Briefcase size={11} /> {v.bags} Bags <Info size={11} className="text-gold" aria-label="Medium suitcases" />
      </span>
    </p>
  );
}

function Features({ v }: { v: TransferVehicle }) {
  return (
    <ul className="mt-[12px] flex flex-wrap gap-[6px]">
      {v.features.map((f) => {
        const Icon = f.icon ? ICONS[f.icon] : null;
        return (
          <li key={f.label} className="flex items-center gap-[5px] rounded-full bg-[#F5F5F4] px-[10px] py-[3px] text-[11px] text-ink">
            {Icon && <Icon size={11} strokeWidth={2} />} {f.label}
          </li>
        );
      })}
    </ul>
  );
}

function Perks() {
  return (
    <div className="space-y-[6px] text-[11px] text-muted">
      <p className="flex items-center gap-[6px]">
        <CircleCheck size={14} strokeWidth={1.6} className="text-[#16A34A]" /> Free cancellation up to 24h before
      </p>
      <p className="flex items-center gap-[6px]">
        <Clock3 size={14} strokeWidth={1.6} className="text-[#16A34A]" /> 60 min free wait at airports
      </p>
    </div>
  );
}

function SelectOrQty({
  selected,
  fits,
  quantity,
  onSelect,
  onQty,
}: {
  selected: boolean;
  fits: boolean;
  quantity: number;
  onSelect: () => void;
  onQty: (n: number) => void;
}) {
  if (selected)
    return (
      <div className="flex h-[38px] items-center justify-center rounded-[6px] border border-gold bg-white">
        <Stepper value={quantity} onChange={onQty} label="Vehicles" />
      </div>
    );
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={!fits}
      title={fits ? undefined : "Too small for your group — add more vehicles first"}
      className="h-[38px] w-full rounded-[6px] border border-line bg-white text-[14px] font-medium text-ink transition hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-line disabled:hover:text-ink"
    >
      {fits ? "Select" : "Too small for your group"}
    </button>
  );
}

export function TransferVehicles() {
  const router = useRouter();
  const params = useSearchParams();
  const [draft, setDraft] = useState<TransferDraft | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<TransferCategory | null>(null);
  const [sort, setSort] = useState<Sort>("price-asc");
  const [quantity, setQuantity] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const fresh = draftFromQuery(new URLSearchParams(params.toString()));
    const saved = loadTransfer();
    // A new search from the hero replaces the draft but keeps the chosen vehicle if it still fits.
    const d = fresh ? { ...fresh, vehicle: saved?.vehicle, passenger: saved?.passenger } : saved;
    if (d) {
      // Recommend the first-choice vehicle by default, as in the design.
      const rec = TRANSFER_FLEET.find((v) => v.recommended);
      const vehicle = d.vehicle ?? (rec ? { id: rec.id, quantity: Math.max(1, Math.ceil(d.passengers / rec.pax), Math.ceil(d.bags / rec.bags)) } : undefined);
      const next = { ...d, vehicle };
      saveTransfer(next);
      setDraft(next);
      setSelectedId(vehicle?.id ?? null);
      setQuantity(vehicle?.quantity ?? 1);
    }
    setLoaded(true);
  }, [params]);

  const fits = (v: TransferVehicle, q = quantity) => !!draft && v.pax * q >= draft.passengers && v.bags * q >= draft.bags;
  const visible = useMemo(() => {
    const list = TRANSFER_FLEET.filter((v) => !filter || v.category === filter);
    return [...list].sort((a, b) => (sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : b.pax - a.pax));
  }, [filter, sort]);
  const featured = visible.filter((v) => v.recommended);
  const grid = visible.filter((v) => !v.recommended);
  const selected = TRANSFER_FLEET.find((v) => v.id === selectedId) ?? null;
  const canProceed = !!selected && fits(selected);

  const persist = (id: string | null, q: number) => {
    if (!draft) return;
    const next = { ...draft, vehicle: id ? { id, quantity: q } : undefined };
    setDraft(next);
    saveTransfer(next);
  };
  const choose = (id: string) => {
    setSelectedId(id);
    persist(id, quantity);
  };
  const changeQty = (n: number) => {
    const q = Math.min(Math.max(n, 1), MAX_QTY);
    setQuantity(q);
    persist(selectedId, q);
  };

  if (!loaded) return <main className="min-h-[70vh] bg-[#F8F8F7]" aria-busy="true" />;

  if (!draft) {
    return (
      <>
        <BookingStepper current={2} steps={TRANSFER_STEPS} />
        <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F8F7] px-4 py-16">
          <div className="max-w-[440px] rounded-[16px] border border-line bg-white p-[28px] text-center">
            <h1 className="text-[22px] font-bold text-ink">Start with your journey</h1>
            <p className="mt-[8px] text-[14px] text-muted">Enter your pickup and dropoff on the home page to see fixed prices.</p>
            <Link href="/#book" className="mt-[18px] inline-flex h-[42px] items-center gap-[6px] rounded-[8px] bg-gold px-[20px] text-[15px] font-semibold text-white hover:bg-gold-hover">
              Get Pricing <ArrowRight size={16} />
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <BookingStepper current={2} steps={TRANSFER_STEPS} />
      <main className="bg-[#F8F8F7]">
        <div className="mx-auto grid max-w-[1328px] gap-[48px] px-4 pb-[120px] pt-[48px] sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-[12px]">
              {FILTERS.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={filter === f.match}
                  onClick={() => setFilter(f.match)}
                  className={`h-[36px] rounded-full border px-[18px] text-[13px] font-medium transition ${
                    filter === f.match ? "border-gold bg-gold text-white" : "border-line bg-white text-ink hover:border-gold"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="mt-[28px] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-[26px] font-semibold leading-[34px] text-ink">Available Fleet Cars</h1>
                <p className="mt-[2px] text-[14px] text-muted">All rates include meet &amp; greet, airport taxes, and toll fees.</p>
              </div>
              <label className="flex items-center gap-[12px] text-[13px] text-muted">
                Sort By:
                <span className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as Sort)}
                    className="h-[30px] cursor-pointer appearance-none rounded-[4px] border border-line bg-white pl-[12px] pr-[32px] text-[13px] text-ink outline-none focus:border-gold"
                  >
                    {SORTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <CircleChevronDown size={14} className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2 text-ink" />
                </span>
              </label>
            </div>

            <div className="mt-[28px] flex items-center justify-between gap-4">
              <p className="text-[14px] font-medium text-ink">Total number of vehicles:</p>
              <Stepper value={quantity} onChange={changeQty} label="Vehicles" />
            </div>
            {selected && !canProceed && (
              <p className="mt-[8px] text-right text-[12px] font-medium text-[#B45309]">
                {quantity} × {selected.model} can&apos;t carry {draft.passengers} passengers and {draft.bags} bags. Add another vehicle or choose a larger one.
              </p>
            )}

            {/* Recommended */}
            {featured.map((v) => {
              const isSel = selectedId === v.id;
              return (
                <article
                  key={v.id}
                  className={`mt-[20px] grid overflow-hidden rounded-[12px] border bg-white sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${
                    isSel ? "border-gold shadow-[0_6px_18px_rgba(201,160,54,0.18)]" : "border-line"
                  }`}
                >
                  <div className="relative bg-[#EFEFEF]">
                    <Photo src={v.img} alt={v.model} className="h-[200px] sm:h-full sm:min-h-[228px]" sizes="(max-width: 640px) 100vw, 440px" priority />
                    <span className="absolute left-[12px] top-[12px] rounded-full border border-gold/40 bg-[#F8F4EA] px-[12px] py-[3px] text-[10px] font-medium uppercase tracking-[0.06em] text-gold">
                      Recommended
                    </span>
                    <div className="absolute inset-x-[12px] bottom-[12px] flex gap-[7px]" aria-hidden>
                      {TRANSFER_GALLERY.map((src) => (
                        <Photo key={src} src={src} alt="" className="h-[38px] flex-1 rounded-[4px] border border-white/70" sizes="64px" />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col p-[20px] sm:pl-[16px]">
                    <h2 className="text-[16px] font-semibold text-ink">
                      {v.class} - {v.model}
                    </h2>
                    <Specs v={v} />
                    <ul className="mt-[14px] flex flex-wrap gap-[8px]">
                      {v.features.map((f) => (
                        <li key={f.label} className="rounded-full border border-line px-[14px] py-[3px] text-[11px] text-ink">
                          {f.label}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-[16px] flex items-end justify-between gap-3">
                      <Perks />
                      <p className="text-[22px] font-bold text-gold">{gbp(v.price)}</p>
                    </div>
                    <div className="mt-auto pt-[16px]">
                      <SelectOrQty selected={isSel} fits={fits(v)} quantity={quantity} onSelect={() => choose(v.id)} onQty={changeQty} />
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Fleet grid */}
            <div className="mt-[24px] grid gap-[24px] sm:grid-cols-2">
              {grid.map((v) => {
                const isSel = selectedId === v.id;
                return (
                  <article
                    key={v.id}
                    className={`flex flex-col overflow-hidden rounded-[12px] border bg-white transition ${
                      isSel ? "border-gold shadow-[0_6px_18px_rgba(201,160,54,0.18)]" : "border-line"
                    } ${fits(v) ? "" : "opacity-70"}`}
                  >
                    <Photo src={v.img} alt={v.model} className="aspect-[280/138] w-full bg-[#EFEFEF]" sizes="(max-width: 640px) 100vw, 420px" />
                    <div className="flex flex-1 flex-col p-[16px]">
                      <h2 className="text-[15px] font-semibold text-ink">
                        {v.class} - {v.model}
                      </h2>
                      <Specs v={v} />
                      <Features v={v} />
                      <div className="mt-[16px] flex items-end justify-between gap-3">
                        <Perks />
                        <p className="text-[22px] font-bold text-ink">{gbp(v.price)}</p>
                      </div>
                      <div className="mt-auto pt-[14px]">
                        <SelectOrQty selected={isSel} fits={fits(v)} quantity={quantity} onSelect={() => choose(v.id)} onQty={changeQty} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {visible.length === 0 && <p className="mt-[24px] text-[14px] text-muted">No vehicles in this category.</p>}
          </div>

          <aside className="lg:sticky lg:top-[24px] lg:self-start">
            <TransferSummary
              draft={draft}
              vehicle={selected}
              quantity={quantity}
              button={
                <button
                  type="button"
                  disabled={!canProceed}
                  onClick={() => router.push("/booking/transfer/passenger")}
                  className="h-[40px] w-full rounded-[6px] bg-gold text-[15px] font-semibold text-white transition hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Proceed to Passenger Details
                </button>
              }
            />
          </aside>
        </div>
      </main>
    </>
  );
}
