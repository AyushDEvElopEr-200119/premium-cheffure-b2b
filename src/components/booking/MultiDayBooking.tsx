"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { loadDraft, saveDraft } from "@/lib/booking";
import { estimateMiles } from "@/lib/places";
import { BookingStepper } from "./BookingChrome";
import {
  ArrowRight,
  BedDouble,
  Briefcase,
  CalendarDays,
  CircleCheck,
  CircleChevronDown,
  Clock3,
  Lightbulb,
  Pencil,
  Trash2,
  UserRound,
} from "lucide-react";
import { StopEditor, fmtDuration, type Stop } from "./StopEditor";

/* ---------- helpers ---------- */

const DAY_MS = 86_400_000;
const MAX_DAYS = 14;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const parseISO = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const toISO = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (iso: string, n: number) => toISO(new Date(parseISO(iso).getTime() + n * DAY_MS));
const longDate = (iso: string) => {
  const d = parseISO(iso);
  return `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
const shortDate = (iso: string) => {
  const d = parseISO(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};
const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  return `${String(((h + 11) % 12) + 1).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const addHours = (hhmm: string, hours: number) => {
  const [h, m] = hhmm.split(":").map(Number);
  const total = Math.round(h * 60 + m + hours * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

const TRIP_TYPES = ["Business Travel", "Corporate Event", "Leisure", "Wedding", "Conference", "Other"];
const DAY_START = "09:00";

/* ---------- small UI pieces ---------- */

const fieldLabel = "mb-[5px] block text-[11px] font-medium uppercase tracking-[0.04em] text-muted";
const fieldBox =
  "flex h-[38px] items-center gap-[10px] rounded-[8px] border border-line bg-white px-[11px] text-[14px] font-medium text-ink focus-within:border-gold";

/** Shows "Monday, 14 Aug 2026" and switches to the native date picker while focused. */
function DateInput({ id, value, min, onChange }: { id: string; value: string; min?: string; onChange: (iso: string) => void }) {
  const [editing, setEditing] = useState(false);
  return (
    <label className={fieldBox} htmlFor={id}>
      <CalendarDays size={15} strokeWidth={1.6} className="shrink-0 text-muted" />
      <input
        id={id}
        type={editing ? "date" : "text"}
        readOnly={!editing}
        min={min}
        value={editing ? value : longDate(value)}
        onFocus={() => setEditing(true)}
        onBlur={() => setEditing(false)}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        className="w-full min-w-0 bg-transparent outline-none [color-scheme:light]"
      />
    </label>
  );
}

function SelectBox({
  id,
  icon,
  value,
  options,
  onChange,
}: {
  id: string;
  icon: React.ReactNode;
  value: number;
  options: { v: number; label: string }[];
  onChange: (v: number) => void;
}) {
  return (
    <label className={`${fieldBox} relative`} htmlFor={id}>
      <span className="shrink-0 text-muted">{icon}</span>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full min-w-0 cursor-pointer appearance-none bg-transparent text-center font-semibold outline-none"
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.label}
          </option>
        ))}
      </select>
      <CircleChevronDown size={16} strokeWidth={1.6} className="pointer-events-none shrink-0 text-ink" />
    </label>
  );
}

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

/** Dot + connector line that links timeline entries (the line runs down into the next row's gap). */
function TimelineDot({ line, gold = false }: { line?: boolean; gold?: boolean }) {
  return (
    <span className="relative flex w-[10px] shrink-0 justify-center">
      <span className={`relative z-10 mt-[5px] h-[7px] w-[7px] rounded-full ${gold ? "bg-gold" : "bg-[#9C948C]"}`} />
      {line && <span className="absolute bottom-[-26px] top-[12px] w-px bg-[#D6D3D1]" aria-hidden />}
    </span>
  );
}

function SavedStop({ stop, line, onEdit, onDelete, label }: { stop: Stop; line?: boolean; onEdit: () => void; onDelete: () => void; label: string }) {
  return (
    <div className="flex gap-[16px]">
      <span className="w-[68px] shrink-0 pt-px text-right text-[13px] font-semibold text-ink">{fmtTime(stop.time)}</span>
      <TimelineDot line={line} gold />
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-[8px] text-[15px] font-medium text-ink">
          {stop.place}
          <span className="rounded-[4px] border border-gold/70 bg-cream-2 px-[6px] py-px text-[11px] font-normal text-gold">{stop.type}</span>
        </p>
        <p className="mt-[4px] text-[13px] text-muted">{stop.notes || `Stay ${fmtDuration(stop.duration)}`}</p>
      </div>
      <div className="flex shrink-0 items-start gap-[8px]">
        <button
          type="button"
          aria-label={`Edit ${label}`}
          onClick={onEdit}
          className="flex h-[26px] w-[26px] items-center justify-center rounded-[5px] bg-[#F5F5F4] text-muted transition hover:bg-line hover:text-ink"
        >
          <Pencil size={13} strokeWidth={1.8} />
        </button>
        <button
          type="button"
          aria-label={`Delete ${label}`}
          onClick={onDelete}
          className="flex h-[26px] w-[26px] items-center justify-center rounded-[5px] bg-[#FDECEC] text-[#E5484D] transition hover:bg-[#FBD5D5]"
        >
          <Trash2 size={13} strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
}

function TimelineRow({ time, title, badge, sub, line }: { time: string; title: string; badge?: string; sub?: string; line?: boolean }) {
  return (
    <div className="flex gap-[16px]">
      <span className="w-[68px] shrink-0 pt-px text-right text-[13px] text-muted">{time}</span>
      <TimelineDot line={line} />
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-[8px] text-[14px] text-muted">
          {title}
          {badge && <span className="rounded-[4px] border border-line px-[6px] py-px text-[10px] text-muted">{badge}</span>}
        </p>
        {sub && <p className="mt-[2px] text-[12px] text-[#9C948C]">{sub}</p>}
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export function MultiDayBooking() {
  const params = useSearchParams();
  const initialStart = /^\d{4}-\d{2}-\d{2}$/.test(params.get("start") ?? "") ? (params.get("start") as string) : "2026-08-14";

  const [start, setStart] = useState(initialStart);
  const paramEnd = params.get("end") ?? "";
  const [end, setEnd] = useState(/^\d{4}-\d{2}-\d{2}$/.test(paramEnd) && paramEnd >= initialStart ? paramEnd : addDays(initialStart, 2));
  const paramTime = params.get("time") ?? "";
  // Day-1 pickup time, from the hero's Time field.
  const [startTime, setStartTime] = useState(/^\d{2}:\d{2}$/.test(paramTime) ? paramTime : DAY_START);
  const [pickup, setPickup] = useState(params.get("pickup") || "Heathrow Airport, Terminal 5");
  const [returnToPickup, setReturnToPickup] = useState(true);
  const [passengers, setPassengers] = useState(Number(params.get("pax")) || 2);
  const [bags, setBags] = useState(Number(params.get("bags")) || 2);
  const [hours, setHours] = useState(8);
  const [tripType, setTripType] = useState(TRIP_TYPES[0]);
  const [stops, setStops] = useState<Record<string, Stop[]>>({});
  const [overnight, setOvernight] = useState<Record<string, string>>({});
  const [activeDay, setActiveDay] = useState(0);
  const router = useRouter();

  // Coming back from Vehicle Selection (no query params): restore the saved itinerary.
  // sessionStorage only exists in the browser, so this runs after mount.
  useEffect(() => {
    if (params.get("pickup") || params.get("start")) return;
    const d = loadDraft();
    if (!d) return;
    setStart(d.start);
    setEnd(d.end);
    setStartTime(d.startTime ?? DAY_START);
    setPickup(d.pickup);
    setReturnToPickup(d.returnToPickup);
    setPassengers(d.passengers);
    setBags(d.bags);
    setHours(d.hours);
    setTripType(d.tripType);
    setStops(d.stops);
    setOvernight(d.overnight);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const days = useMemo(() => {
    const n = Math.round((parseISO(end).getTime() - parseISO(start).getTime()) / DAY_MS) + 1;
    return Array.from({ length: Math.min(Math.max(n, 1), MAX_DAYS) }, (_, i) => addDays(start, i));
  }, [start, end]);

  // Includes the day-1 pickup once a stop has been added (matches the design: 5 + 5 + 4 = 14).
  const addedStops = days.reduce((n, d) => n + (stops[d]?.length ?? 0), 0);
  const totalStops = addedStops > 0 ? addedStops + 1 : 0;
  const ready = days.every((d) => (stops[d]?.length ?? 0) > 0);
  const daysWithoutStops = days.filter((d) => !(stops[d]?.length)).length;

  const changeStart = (iso: string) => {
    const length = days.length;
    setStart(iso);
    setEnd(addDays(iso, length - 1));
  };
  const changeEnd = (iso: string) => setEnd(parseISO(iso) < parseISO(start) ? start : iso);

  /** Which stop editor is open: a day, plus a stop id when editing an existing stop. */
  const [editor, setEditor] = useState<{ day: string; id?: number } | null>(null);

  const openEditor = (day: string, i: number, id?: number) => {
    setActiveDay(i);
    setEditor({ day, id });
  };
  /** Default arrival: 90 minutes after the previous stop (or after the 09:00 pickup on day 1). */
  const nextTime = (list: Stop[], i: number) => addHours(list.at(-1)?.time ?? (i === 0 ? startTime : "08:00"), 1.5);
  const saveStop = (day: string, stop: Stop) => {
    setStops((s) => {
      const list = s[day] ?? [];
      const next = list.some((x) => x.id === stop.id) ? list.map((x) => (x.id === stop.id ? stop : x)) : [...list, stop];
      return { ...s, [day]: next.sort((a, b) => a.time.localeCompare(b.time)) };
    });
    setEditor(null);
  };
  const removeStop = (day: string, id: number) => setStops((s) => ({ ...s, [day]: (s[day] ?? []).filter((x) => x.id !== id) }));

  /** Save the trip and open Vehicle Selection (also used by "Skip", which allows an empty itinerary). */
  const goToVehicles = () => {
    const previous = loadDraft();
    saveDraft({
      kind: "multi-day",
      start,
      startTime,
      end: days.at(-1) as string,
      days,
      pickup,
      returnToPickup,
      passengers,
      bags,
      hours,
      tripType,
      stops,
      overnight,
      vehicle: previous?.vehicle,
    });
    router.push("/booking/vehicle");
  };

  const range = (from: number, to: number, unit: (n: number) => string) =>
    Array.from({ length: to - from + 1 }, (_, i) => ({ v: from + i, label: unit(from + i) }));

  return (
    <>
    <BookingStepper current={1} currentComplete={ready} />
    <main className="bg-[#F8F8F7]">
      <div className="mx-auto grid max-w-[1328px] gap-[48px] px-4 pb-[160px] pt-[48px] sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        {/* ---------------- left column ---------------- */}
        <div className="min-w-0">
          <h1 className="text-[28px] font-bold leading-[38px] tracking-[-0.01em] text-ink md:text-[32px] md:leading-[40px]">Plan Your Multi-Day Trip</h1>
          <p className="mt-[6px] text-[16px] text-muted">Set your dates, pickup location, and build your day-by-day itinerary.</p>

          {/* Trip details */}
          <section className="mt-[32px] rounded-[16px] border border-line bg-white px-[20px] pb-[20px] pt-[18px]">
            <h2 className="text-[17px] font-semibold text-ink">Trip Details &amp; Options</h2>

            <div className="mt-[12px] grid gap-[12px] border-b border-line pb-[12px] sm:grid-cols-[1fr_1fr_119px]">
              <div>
                <label className={fieldLabel} htmlFor="start">Start Date</label>
                <DateInput id="start" value={start} onChange={changeStart} />
              </div>
              <div>
                <label className={fieldLabel} htmlFor="end">End Date</label>
                <DateInput id="end" value={end} min={start} onChange={changeEnd} />
              </div>
              <div>
                <span className={fieldLabel}>Duration</span>
                <span className="flex h-[38px] items-center justify-center rounded-[8px] border border-gold bg-cream-2 text-[14px] font-semibold text-gold">
                  {days.length} {days.length === 1 ? "Day" : "Days"}
                </span>
              </div>
            </div>

            <div className="grid gap-[12px] border-b border-line py-[12px] sm:grid-cols-[1fr_220px]">
              <div>
                <label className={fieldLabel} htmlFor="pickup">Primary Pickup Location</label>
                <label className={fieldBox} htmlFor="pickup">
                  <CircleCheck size={15} strokeWidth={1.6} className="shrink-0 text-gold" />
                  <input id="pickup" value={pickup} onChange={(e) => setPickup(e.target.value)} className="w-full min-w-0 bg-transparent outline-none" />
                </label>
              </div>
              <div>
                <span className={fieldLabel}>Return to Same Location</span>
                <div className={`${fieldBox} justify-between`}>
                  <span>{returnToPickup ? "Active Toggle" : "Off"}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={returnToPickup}
                    aria-label="Return to the same location"
                    onClick={() => setReturnToPickup((v) => !v)}
                    className={`relative h-[20px] w-[34px] rounded-full transition ${returnToPickup ? "bg-gold" : "bg-[#D6D3D1]"}`}
                  >
                    <span className={`absolute top-[2px] h-[16px] w-[16px] rounded-full bg-white shadow transition-all ${returnToPickup ? "left-[16px]" : "left-[2px]"}`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-[12px] border-b border-line py-[12px] sm:grid-cols-3">
              <div>
                <label className={fieldLabel} htmlFor="pax">Passengers</label>
                <SelectBox id="pax" icon={<UserRound size={15} strokeWidth={1.6} />} value={passengers} onChange={setPassengers} options={range(1, 16, (n) => `${n} ${n === 1 ? "Passenger" : "Passengers"}`)} />
              </div>
              <div>
                <label className={fieldLabel} htmlFor="bags">Luggage Capacity</label>
                <SelectBox id="bags" icon={<Briefcase size={15} strokeWidth={1.6} />} value={bags} onChange={setBags} options={range(0, 16, (n) => `${n} ${n === 1 ? "Bag" : "Bags"}`)} />
              </div>
              <div>
                <label className={fieldLabel} htmlFor="hours">Hours Per Day</label>
                <SelectBox id="hours" icon={<Clock3 size={15} strokeWidth={1.6} />} value={hours} onChange={setHours} options={range(4, 12, (n) => `${n} Hours / Day`)} />
              </div>
            </div>

            <div className="pt-[12px]">
              <span className={fieldLabel}>Primary Trip Type</span>
              <div className="flex flex-wrap gap-[8px]">
                {TRIP_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={tripType === t}
                    onClick={() => setTripType(t)}
                    className={`rounded-full border px-[13px] py-[4px] text-[13px] transition ${
                      tripType === t ? "border-gold bg-gold font-medium text-white" : "border-line bg-white text-ink hover:border-gold"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Itinerary */}
          <h2 className="mt-[40px] flex flex-wrap items-center gap-[10px] text-[22px] font-bold text-ink">
            Build Your Itinerary
            {ready && (
              <span className="flex items-center gap-[4px] rounded-full border border-[#1E8E3E] bg-[#F1FAF3] px-[8px] py-px text-[10px] font-semibold uppercase tracking-[0.04em] text-[#1E8E3E]">
                <CircleCheck size={11} strokeWidth={2.2} /> Complete
              </span>
            )}
          </h2>
          <p className="mt-[4px] text-[14px] text-muted">Add your destinations for each day. We&apos;ll handle the routing and timing.</p>

          <div className="mt-[18px] flex flex-col gap-3 rounded-[8px] border border-gold/50 bg-cream-2 px-[16px] py-[14px] text-[13px] leading-[20px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              <Lightbulb size={13} className="mb-[2px] inline text-gold" /> <b className="text-ink">Tip:</b> You don&apos;t need to plan every minute. Add key stops
              and we&apos;ll manage the transitions. You can also skip the itinerary and let our concierge team plan your route.
            </p>
            <button type="button" onClick={goToVehicles} className="flex shrink-0 items-center gap-[4px] font-semibold text-gold hover:underline">
              Skip to Vehicle Selection <ArrowRight size={13} />
            </button>
          </div>

          <div className="mt-[16px] space-y-[16px]">
            {days.map((day, i) => {
              const list = stops[day] ?? [];
              const first = i === 0;
              const last = i === days.length - 1;
              const active = i === activeDay;
              const editingHere = editor?.day === day;
              // While a stop is being added or edited, the other days fold down to their header.
              const collapsed = editor !== null && !editingHere;
              const prevOvernight = i > 0 ? overnight[days[i - 1]] : undefined;
              const ctx = { dayIndex: i, isLastDay: last, prevOvernight, overnight: overnight[day], pickup };
              // A Final Drop-off stop replaces the automatic return-to-pickup row on the last day.
              const hasFinalDropOff = last && list.some((s) => s.type === "Final Drop-off");
              const miles = estimateMiles([
                ...(first ? [pickup] : prevOvernight ? [prevOvernight] : []),
                ...list.map((s) => s.place),
                ...(last && returnToPickup && !hasFinalDropOff ? [pickup] : []),
              ]);
              return (
                <article
                  key={day}
                  onFocusCapture={() => setActiveDay(i)}
                  className={`rounded-[14px] border bg-white px-[20px] transition ${collapsed ? "py-[18px]" : "pb-[20px] pt-[18px]"} ${
                    active && !collapsed ? "border-gold/60 shadow-[inset_3px_0_0_#C9A036]" : "border-line"
                  }`}
                >
                  <header
                    className={`flex items-center justify-between gap-3 ${collapsed ? "cursor-pointer" : ""}`}
                    onClick={collapsed ? () => (setEditor(null), setActiveDay(i)) : undefined}
                  >
                    <div className="flex items-center gap-[12px]">
                      <span className={`rounded-[4px] border px-[7px] py-[2px] text-[11px] font-medium ${active ? "border-gold/60 bg-cream-2 text-gold" : "border-line text-muted"}`}>
                        DAY {i + 1}
                      </span>
                      <h3 className={`text-[17px] ${active ? "font-semibold text-ink" : "font-medium text-ink/80"}`}>{longDate(day)}</h3>
                    </div>
                    <span className="rounded-[4px] bg-[#F5F5F4] px-[8px] py-[3px] text-[11px] text-ink/80">{hours} hrs active</span>
                  </header>

                  {!collapsed && (
                  <div className="mt-[18px] space-y-[26px]">
                    {first && (
                      <TimelineRow
                        time={fmtTime(startTime)}
                        title={pickup || "Pickup location"}
                        badge="Primary Pickup"
                        sub="Primary Pickup Location"
                        line={list.length > 0 || editingHere}
                      />
                    )}

                    {list.map((s, n) =>
                      editor?.day === day && editor.id === s.id ? (
                        <div key={s.id} className="sm:ml-[24px]">
                          <StopEditor
                            day={i + 1}
                            step={n + 1}
                            initial={s}
                            defaultTime={s.time}
                            context={ctx}
                            onSave={(stop) => saveStop(day, stop)}
                            onCancel={() => setEditor(null)}
                          />
                        </div>
                      ) : (
                        <SavedStop
                          key={s.id}
                          stop={s}
                          line={n < list.length - 1 || editingHere}
                          onEdit={() => openEditor(day, i, s.id)}
                          onDelete={() => removeStop(day, s.id)}
                          label={`day ${i + 1} stop ${n + 1}`}
                        />
                      ),
                    )}

                    {editor?.day === day && editor.id === undefined ? (
                      <div className="sm:ml-[24px]">
                        <StopEditor
                          day={i + 1}
                          step={list.length + 1}
                          defaultTime={nextTime(list, i)}
                          context={ctx}
                          onSave={(stop) => saveStop(day, stop)}
                          onCancel={() => setEditor(null)}
                        />
                      </div>
                    ) : editingHere ? null : list.length === 0 ? (
                      <div className={`flex ${first || last ? "sm:pl-[94px]" : "sm:pl-[193px]"}`}>
                        <div className="flex w-full flex-col items-center gap-[12px] rounded-[8px] border border-dashed border-[#D6D3D1] px-4 py-[22px] text-center">
                          <button
                            type="button"
                            onClick={() => openEditor(day, i)}
                            className={`flex items-center gap-[6px] rounded-[6px] border px-[18px] py-[8px] text-[14px] font-medium transition ${
                              active ? "border-gold/70 bg-cream-2 text-gold hover:bg-cream" : "border-line text-ink hover:border-gold"
                            }`}
                          >
                            <CircleCheck size={15} strokeWidth={1.6} /> + Add Your First Stop
                          </button>
                          <p className="text-[13px] text-muted">
                            {first
                              ? "Where do you need to go? Add hotels, meetings, restaurants, or sightseeing spots."
                              : last
                                ? ""
                                : `Day ${i + 1} will start from your overnight location.`}
                          </p>
                        </div>
                      </div>
                    ) : null}

                    {last && returnToPickup && !hasFinalDropOff && (
                      <TimelineRow
                        time={fmtTime(addHours(startTime, hours))}
                        title={pickup || "Pickup location"}
                        badge="Return to pickup location"
                        sub="Final Drop-off for flight departure"
                      />
                    )}
                  </div>
                  )}

                  {!last && !collapsed && (
                    <label className="mt-[18px] flex items-center gap-[12px] rounded-[8px] border border-line bg-[#FAFAF9] px-[12px] py-[10px]">
                      <BedDouble size={16} strokeWidth={1.6} className="shrink-0 text-muted" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-medium uppercase tracking-[0.1em] text-ink/80">Overnight Stay</span>
                        <input
                          value={overnight[day] ?? ""}
                          onChange={(e) => setOvernight((o) => ({ ...o, [day]: e.target.value }))}
                          placeholder="Where are you staying tonight? Search hotels or private addresses..."
                          className="mt-[2px] w-full bg-transparent text-[13px] font-medium text-ink outline-none placeholder:font-normal placeholder:text-[#9C948C]"
                        />
                      </span>
                    </label>
                  )}

                  {!collapsed && list.length > 0 && !editingHere && (
                    <div className="mt-[18px] flex items-center justify-between gap-3 border-t border-line pt-[14px]">
                      <p className="text-[13px] text-muted">
                        {/* The day-1 airport pickup counts as a stop, as in the design. */}
                        {list.length + (first ? 1 : 0)} {list.length + (first ? 1 : 0) === 1 ? "stop" : "stops"}
                        {miles ? ` · Est. ${miles} miles` : ""} · {hours} hrs chauffeur
                      </p>
                      <button
                        type="button"
                        onClick={() => openEditor(day, i)}
                        className="flex h-[26px] items-center gap-[2px] rounded-[5px] border border-gold px-[10px] text-[12px] font-medium text-gold transition hover:bg-cream-2"
                      >
                        + Add Stop
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {days.length < MAX_DAYS && (
            <button
              type="button"
              onClick={() => setEnd(addDays(end, 1))}
              className="mt-[16px] rounded-[8px] border border-line bg-white px-[22px] py-[10px] text-[14px] text-muted hover:border-gold hover:text-ink"
            >
              + Add Another Day
            </button>
          )}

          <div id="continue" className="mt-[16px]">
            <button
              type="button"
              disabled={!ready}
              onClick={goToVehicles}
              className="flex h-[48px] w-full items-center justify-center gap-[6px] rounded-[8px] text-[16px] font-semibold transition enabled:bg-gold enabled:text-white enabled:hover:bg-gold-hover disabled:cursor-not-allowed disabled:bg-[#E7E6E4] disabled:text-[#9C948C]"
            >
              Continue to Vehicle Selection <ArrowRight size={16} />
            </button>
            <p className="mt-[14px] text-center text-[13px] text-muted">
              {ready ? "Your itinerary is complete. You can still make changes after selecting your vehicle." : `Add at least one stop per day to continue${daysWithoutStops < days.length ? ` (${daysWithoutStops} left)` : ""}`}
            </p>
          </div>
        </div>

        {/* ---------------- booking summary ---------------- */}
        <aside className="lg:sticky lg:top-[24px] lg:self-start">
          <div className="rounded-[16px] border border-line bg-white px-[22px] pb-[22px] pt-[20px]">
            <h2 className="text-[18px] font-semibold text-ink">Booking Summary</h2>

            <div className="mt-[6px] flex gap-[12px] border-b border-dashed border-line py-[10px]">
              <span className="mt-[16px] h-[6px] w-[6px] shrink-0 rounded-full bg-gold" />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Trip Type</p>
                <p className="mt-[3px] text-[14px] font-medium text-ink">Multi-Day Hire</p>
              </div>
            </div>
            <SummaryRow icon={<CalendarDays size={15} strokeWidth={1.6} />} label="Dates & Duration">
              {shortDate(start)} – {longDate(days.at(-1) as string).split(", ")[1]} ({days.length} {days.length === 1 ? "Day" : "Days"})
            </SummaryRow>
            <SummaryRow icon={<CircleCheck size={15} strokeWidth={1.6} />} label="Total Stops">
              {totalStops} {totalStops === 1 ? "stop" : "stops"} added
            </SummaryRow>
            <SummaryRow icon={<Clock3 size={15} strokeWidth={1.6} />} label="Daily Allocation">
              {hours} hrs/day ({hours * days.length} hrs total)
            </SummaryRow>
            <SummaryRow icon={<CircleCheck size={15} strokeWidth={1.6} className="text-gold" />} label={returnToPickup ? "Pickup & Return" : "Pickup"}>
              {pickup || "—"}
            </SummaryRow>
            <div className="flex items-center gap-[12px] border-b border-line py-[14px] text-[14px] text-ink">
              <UserRound size={15} strokeWidth={1.6} className="text-muted" />
              {passengers} {passengers === 1 ? "Passenger" : "Passengers"} · {bags} {bags === 1 ? "Bag" : "Bags"}
            </div>

            <div className="border-b border-line py-[14px]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Itinerary Status</p>
                {ready ? (
                  <span className="flex items-center gap-[3px] rounded-[4px] border border-[#1E8E3E] bg-[#F1FAF3] px-[5px] py-px text-[9px] font-semibold uppercase text-[#1E8E3E]">
                    <CircleCheck size={9} strokeWidth={2.4} /> Ready
                  </span>
                ) : (
                  <span className="rounded-[4px] border border-[#D97706] bg-[#FFF8EB] px-[5px] py-px text-[9px] font-semibold uppercase text-[#B45309]">In Progress</span>
                )}
              </div>
              <p className="mt-[6px] text-[13px] text-ink">
                {ready ? `All ${days.length} days fully planned` : `${days.length - daysWithoutStops} of ${days.length} days planned`}
              </p>
            </div>

            <div className="mt-[14px] flex items-center justify-between rounded-[8px] border border-line bg-[#FAFAF9] px-[12px] py-[11px] text-[13px]">
              <span className="text-muted">Est. Price</span>
              <span className={`font-semibold ${ready ? "text-gold" : "text-ink"}`}>{ready ? "Calculated after vehicle" : "Calculated after itinerary"}</span>
            </div>
            <p className="mt-[16px] flex items-center gap-[6px] text-[11px] text-muted">
              <CircleCheck size={12} className="text-gold" /> All-inclusive rates. No hidden fees or surprises.
            </p>
            <button
              type="button"
              disabled={!ready}
              onClick={goToVehicles}
              className="mt-[12px] h-[38px] w-full rounded-[6px] bg-gold text-[14px] font-semibold text-white transition hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-90"
            >
              {ready ? "Proceed to Vehicle Selection" : "Add stops to continue"}
            </button>
          </div>
        </aside>
      </div>
    </main>
    </>
  );
}
