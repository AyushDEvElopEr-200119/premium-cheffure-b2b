"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { dayRate, gbp, vehicleHire } from "@/lib/pricing";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Briefcase, CalendarDays, Check, CircleCheck, Clock3, Minus, Plus, UserRound } from "lucide-react";
import { loadDraft, saveDraft, type MultiDayDraft } from "@/lib/booking";
import { VEHICLES, type Vehicle, type VehicleCategory } from "@/lib/vehicles";
import { Photo } from "@/components/ui";

const FILTERS: { label: string; match: VehicleCategory | null }[] = [
  { label: "All", match: null },
  { label: "Saloons", match: "Saloon" },
  { label: "SUV", match: "SUV" },
  { label: "Van", match: "Van" },
  { label: "Luxury", match: "Luxury" },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const shortDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

function SummaryRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-[12px] border-b border-dashed border-line py-[10px]">
      <span className="mt-[11px] shrink-0 text-muted">{icon}</span>
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{label}</p>
        <p className="mt-[3px] text-[14px] font-medium text-ink">{children}</p>
      </div>
    </div>
  );
}

function VehicleCard({
  v,
  selected,
  fits,
  quantity,
  draft,
  onSelect,
}: {
  v: Vehicle;
  selected: boolean;
  fits: boolean;
  quantity: number;
  draft: MultiDayDraft;
  onSelect: () => void;
}) {
  const total = vehicleHire(v, draft, quantity);
  return (
    <article
      className={`grid overflow-hidden rounded-[14px] border bg-white transition sm:grid-cols-[260px_minmax(0,1fr)] ${
        selected ? "border-gold shadow-[0_0_0_1px_#C9A036,0_6px_16px_rgba(201,160,54,0.15)]" : "border-line"
      } ${fits ? "" : "opacity-60"}`}
    >
      <div className="relative">
        <Photo src={v.img} alt={v.name} className="h-[190px] sm:h-full sm:min-h-[190px]" sizes="260px" />
        {v.recommended && (
          <span className="absolute left-[12px] top-[12px] rounded-full bg-gold px-[10px] py-[3px] text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
            Recommended
          </span>
        )}
      </div>
      <div className="flex flex-col gap-[14px] p-[20px] md:flex-row md:items-stretch md:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">{v.tier}</p>
          <h3 className="mt-[4px] text-[18px] font-semibold text-ink">{v.name}</h3>
          <p className="mt-[8px] flex items-center gap-[14px] text-[13px] text-muted">
            <span className="flex items-center gap-[5px]">
              <UserRound size={14} strokeWidth={1.7} /> {v.pax} Pax
            </span>
            <span className="flex items-center gap-[5px]">
              <Briefcase size={14} strokeWidth={1.7} /> {v.bags} Bags
            </span>
          </p>
          <ul className="mt-[12px] flex flex-wrap gap-[6px]">
            {v.features.map((f) => (
              <li key={f} className="rounded-full border border-line bg-[#FAFAF9] px-[10px] py-[3px] text-[12px] text-[#3D3833]">
                {f}
              </li>
            ))}
          </ul>
          {!fits && <p className="mt-[10px] text-[12px] font-medium text-[#B45309]">Too small for your group — add another vehicle above to use this one.</p>}
        </div>
        <div className="flex shrink-0 flex-row items-end justify-between gap-3 md:flex-col md:items-end">
          <div className="md:text-right">
            <p className="text-[22px] font-bold leading-none text-ink">{gbp(total)}</p>
            <p className="mt-[5px] text-[12px] text-muted">
              {gbp(dayRate(v, draft.hours))}/day × {draft.days.length} {draft.days.length === 1 ? "day" : "days"}
              {quantity > 1 ? ` × ${quantity}` : ""}
            </p>
          </div>
          <button
            type="button"
            disabled={!fits}
            aria-pressed={selected}
            onClick={onSelect}
            className={`flex h-[38px] min-w-[132px] items-center justify-center gap-[6px] rounded-[8px] px-[16px] text-[14px] font-semibold transition disabled:cursor-not-allowed ${
              selected ? "bg-gold text-white" : "border border-gold bg-white text-gold hover:bg-cream-2"
            }`}
          >
            {selected ? (
              <>
                <Check size={15} strokeWidth={2.4} /> Selected
              </>
            ) : (
              "Select Vehicle"
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function VehicleSelection() {
  const [draft, setDraft] = useState<MultiDayDraft | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState<VehicleCategory | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // sessionStorage is only available in the browser, so read it after mount.
  useEffect(() => {
    const d = loadDraft();
    setDraft(d);
    if (d?.vehicle) {
      setSelectedId(d.vehicle.id);
      setQuantity(d.vehicle.quantity);
    }
    setLoaded(true);
  }, []);

  const tripHours = draft ? draft.hours * draft.days.length : 0;
  const addedStops = draft ? Object.values(draft.stops).reduce((n, l) => n + l.length, 0) : 0;
  const totalStops = addedStops > 0 ? addedStops + 1 : 0; // includes the day-1 pickup, as on the itinerary page
  const router = useRouter();
  const fits = (v: Vehicle) => !!draft && v.pax * quantity >= draft.passengers && v.bags * quantity >= draft.bags;

  const list = useMemo(() => VEHICLES.filter((v) => !filter || v.category === filter), [filter]);
  const selected = VEHICLES.find((v) => v.id === selectedId) ?? null;
  const selectionFits = !!selected && fits(selected);
  const total = selected && draft ? vehicleHire(selected, draft, quantity) : 0;

  const choose = (id: string) => {
    setSelectedId(id);
    if (draft) saveDraft({ ...draft, vehicle: { id, quantity } });
  };
  const changeQty = (q: number) => {
    const next = Math.min(Math.max(q, 1), 6);
    setQuantity(next);
    if (draft && selectedId) saveDraft({ ...draft, vehicle: { id: selectedId, quantity: next } });
  };

  if (!loaded) return <main className="min-h-[70vh] bg-[#F8F8F7]" aria-busy="true" />;

  if (!draft) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F8F7] px-4 py-16">
        <div className="max-w-[440px] rounded-[16px] border border-line bg-white p-[28px] text-center">
          <h1 className="text-[22px] font-bold text-ink">Start with your trip details</h1>
          <p className="mt-[8px] text-[14px] text-muted">Tell us your dates and pickup location first, then choose the right vehicle.</p>
          <Link href="/booking/multi-day" className="mt-[18px] inline-flex h-[42px] items-center gap-[6px] rounded-[8px] bg-gold px-[20px] text-[15px] font-semibold text-white hover:bg-gold-hover">
            Plan Your Trip <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#F8F8F7]">
      <div className="mx-auto grid max-w-[1328px] gap-[48px] px-4 pb-[120px] pt-[40px] sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <Link href="/booking/multi-day" className="inline-flex items-center gap-[6px] text-[14px] font-medium text-muted hover:text-gold">
            <ArrowLeft size={15} /> Back to itinerary
          </Link>
          <h1 className="mt-[14px] text-[28px] font-bold leading-[38px] tracking-[-0.01em] text-ink md:text-[32px] md:leading-[40px]">Choose Your Vehicle</h1>
          <p className="mt-[6px] text-[16px] text-muted">
            For {draft.passengers} {draft.passengers === 1 ? "passenger" : "passengers"} and {draft.bags} {draft.bags === 1 ? "bag" : "bags"}, {draft.hours} hours a day
            over {draft.days.length} {draft.days.length === 1 ? "day" : "days"}.
          </p>

          <div className="mt-[28px] flex flex-col gap-4 rounded-[14px] border border-line bg-white px-[20px] py-[16px] md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-[8px]">
              {FILTERS.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={filter === f.match}
                  onClick={() => setFilter(f.match)}
                  className={`rounded-full border px-[14px] py-[5px] text-[13px] transition ${
                    filter === f.match ? "border-gold bg-gold font-medium text-white" : "border-line bg-white text-ink hover:border-gold"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-[12px] text-[13px] text-muted">
              Total vehicles selected:
              <div className="flex items-center rounded-[8px] border border-line">
                <button type="button" aria-label="Fewer vehicles" onClick={() => changeQty(quantity - 1)} disabled={quantity <= 1} className="flex h-[32px] w-[32px] items-center justify-center text-ink disabled:text-line">
                  <Minus size={14} />
                </button>
                <span className="w-[28px] text-center text-[14px] font-semibold text-ink" aria-live="polite">
                  {quantity}
                </span>
                <button type="button" aria-label="More vehicles" onClick={() => changeQty(quantity + 1)} disabled={quantity >= 6} className="flex h-[32px] w-[32px] items-center justify-center text-ink disabled:text-line">
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>

          <h2 className="mt-[28px] text-[20px] font-bold text-ink">Available Fleet Cars</h2>
          <p className="mt-[4px] text-[14px] text-muted">All rates include meet &amp; greet, airport taxes, and toll fees.</p>

          <div className="mt-[16px] space-y-[16px]">
            {list.map((v) => (
              <VehicleCard key={v.id} v={v} selected={selectedId === v.id} fits={fits(v)} quantity={quantity} draft={draft} onSelect={() => choose(v.id)} />
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-[24px] lg:self-start">
          <div className="rounded-[16px] border border-line bg-white px-[22px] pb-[22px] pt-[20px]">
            <h2 className="text-[18px] font-semibold text-ink">Booking Summary</h2>
            <SummaryRow icon={<CalendarDays size={15} strokeWidth={1.6} />} label="Multi-Day Hire">
              {shortDate(draft.days[0])} – {shortDate(draft.days.at(-1) as string)} ({draft.days.length} {draft.days.length === 1 ? "Day" : "Days"})
            </SummaryRow>
            <SummaryRow icon={<CircleCheck size={15} strokeWidth={1.6} />} label="Itinerary">
              {totalStops} {totalStops === 1 ? "stop" : "stops"} planned
            </SummaryRow>
            <SummaryRow icon={<Clock3 size={15} strokeWidth={1.6} />} label="Daily Allocation">
              {draft.hours} hrs/day ({tripHours} hrs total)
            </SummaryRow>
            <SummaryRow icon={<CircleCheck size={15} strokeWidth={1.6} className="text-gold" />} label={draft.returnToPickup ? "Pickup & Return" : "Pickup"}>
              {draft.pickup}
            </SummaryRow>
            <div className="flex items-center gap-[12px] border-b border-line py-[14px] text-[14px] text-ink">
              <UserRound size={15} strokeWidth={1.6} className="text-muted" />
              {draft.passengers} {draft.passengers === 1 ? "Passenger" : "Passengers"} · {draft.bags} {draft.bags === 1 ? "Bag" : "Bags"}
            </div>

            <div className="mt-[14px] rounded-[8px] border border-line bg-[#FAFAF9] px-[12px] py-[11px] text-[13px]">
              {selected ? (
                <>
                  <div className="flex justify-between gap-3">
                    <span className="text-muted">Vehicle</span>
                    <span className="text-right font-semibold text-ink">
                      {quantity > 1 ? `${quantity} × ` : ""}
                      {selected.name}
                    </span>
                  </div>
                  <div className="mt-[6px] flex justify-between gap-3">
                    <span className="text-muted">Rate</span>
                    <span className="text-ink">
                      {gbp(dayRate(selected, draft.hours))}/day × {draft.days.length}{quantity > 1 ? ` × ${quantity}` : ""}
                    </span>
                  </div>
                  <div className="mt-[10px] flex justify-between gap-3 border-t border-line pt-[10px]">
                    <span className="font-medium text-ink">{draft.days.length}-Day Total</span>
                    <span className="text-[16px] font-bold text-ink">{gbp(total)}</span>
                  </div>
                </>
              ) : (
                <div className="flex justify-between">
                  <span className="text-muted">Est. Price</span>
                  <span className="font-semibold text-ink">Select a vehicle</span>
                </div>
              )}
            </div>
            <p className="mt-[16px] flex items-center gap-[6px] text-[11px] text-muted">
              <CircleCheck size={12} className="text-gold" /> All-inclusive rates. No hidden fees or surprises.
            </p>
            <button
              type="button"
              disabled={!selectionFits}
              onClick={() => router.push("/booking/passenger")}
              className="mt-[12px] flex h-[40px] w-full items-center justify-center gap-[6px] rounded-[6px] bg-gold text-[14px] font-semibold text-white transition hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              Proceed to Passenger Details <ArrowRight size={15} />
            </button>
            <p className="mt-[8px] text-center text-[12px] text-muted">
              {selectionFits ? "Parking, overnight allowance and discounts are added at review." : "Select a vehicle that fits your group to continue."}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
