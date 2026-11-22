"use client";

import { useId, useMemo, useState } from "react";
import {
  BedDouble,
  Briefcase,
  Building2,
  Camera,
  CircleX,
  Clock3,
  Ellipsis,
  Hourglass,
  MapPin,
  Plane,
  PlaneTakeoff,
  Presentation,
  Search,
  ShoppingBag,
  Sunrise,
  UtensilsCrossed,
} from "lucide-react";
import { searchPlaces, type PlaceType } from "@/lib/places";

export type Stop = { id: number; time: string; place: string; type: PlaceType; duration: number; notes: string };

export const STOP_TYPES: { type: PlaceType; Icon: typeof Briefcase }[] = [
  { type: "Meeting/Business", Icon: Briefcase },
  { type: "Hotel/Accommodation", Icon: Building2 },
  { type: "Restaurant/Dining", Icon: UtensilsCrossed },
  { type: "Sightseeing", Icon: Camera },
  { type: "Shopping", Icon: ShoppingBag },
  { type: "Airport", Icon: Plane },
  { type: "Conference", Icon: Presentation },
  { type: "Other", Icon: Ellipsis },
];

/** Day-specific stop types: shown only where they make sense. */
const CONTEXT_TYPES: { type: PlaceType; Icon: typeof Briefcase; when: (c: StopContext) => boolean }[] = [
  { type: "Start from overnight", Icon: Sunrise, when: (c) => c.dayIndex > 0 },
  { type: "Return to overnight", Icon: BedDouble, when: (c) => !c.isLastDay },
  { type: "Final Drop-off", Icon: PlaneTakeoff, when: (c) => c.isLastDay },
];

export type StopContext = {
  dayIndex: number;
  isLastDay: boolean;
  /** Overnight stay entered on the previous day (where this day starts). */
  prevOvernight?: string;
  /** Overnight stay entered for this day (where this day ends). */
  overnight?: string;
  pickup: string;
};

const DURATIONS = [15, 30, 45, 60, 90, 120, 150, 180, 240, 300, 360, 480];
export const fmtDuration = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const hs = h ? `${h} ${h === 1 ? "Hour" : "Hours"}` : "";
  const ms = m ? `${m} Mins` : "";
  return [hs, ms].filter(Boolean).join(", ");
};
export const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  return `${String(((h + 11) % 12) + 1).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

const label = "mb-[8px] block text-[12px] font-medium uppercase text-[#3D3833]";
const box =
  "flex h-[42px] items-center gap-[10px] rounded-[8px] border border-line bg-white px-[12px] text-[15px] text-ink focus-within:border-gold";

/** "Add New Stop to Day N" panel. Values from the 1600px itinerary design. */
export function StopEditor({
  day,
  step,
  initial,
  defaultTime,
  context,
  onSave,
  onCancel,
}: {
  day: number;
  step: number;
  initial?: Stop;
  defaultTime: string;
  context: StopContext;
  onSave: (stop: Stop) => void;
  onCancel: () => void;
}) {
  const types = [...STOP_TYPES.slice(0, -1), ...CONTEXT_TYPES.filter((t) => t.when(context)), STOP_TYPES.at(-1)!];
  const same = (a?: string, b?: string) => !!a && !!b && a.trim().toLowerCase() === b.trim().toLowerCase();
  /** Infer the special types from where the stop is. */
  const typeFor = (name: string, suggested?: PlaceType): PlaceType | undefined => {
    if (context.dayIndex > 0 && same(name, context.prevOvernight)) return "Start from overnight";
    if (!context.isLastDay && same(name, context.overnight)) return "Return to overnight";
    if (context.isLastDay && same(name, context.pickup)) return "Final Drop-off";
    return suggested;
  };
  /** Picking a special type fills in its place when the search is empty. */
  const placeFor = (t: PlaceType) =>
    t === "Start from overnight" ? context.prevOvernight : t === "Return to overnight" ? context.overnight : t === "Final Drop-off" ? context.pickup : undefined;
  const uid = useId();
  const [query, setQuery] = useState(initial?.place ?? "");
  const [place, setPlace] = useState(initial?.place ?? "");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const [type, setType] = useState<PlaceType>(initial?.type ?? "Meeting/Business");
  const [time, setTime] = useState(initial?.time ?? defaultTime);
  const [editingTime, setEditingTime] = useState(false);
  const [duration, setDuration] = useState(initial?.duration ?? 150);
  const [notes, setNotes] = useState(initial?.notes ?? "");

  const suggestions = useMemo(() => (open ? searchPlaces(query) : []), [open, query]);

  const choose = (name: string, t?: PlaceType) => {
    setQuery(name);
    setPlace(name);
    const inferred = typeFor(name, t);
    if (inferred) setType(inferred);
    setOpen(false);
  };
  const pickType = (t: PlaceType) => {
    setType(t);
    const fill = placeFor(t);
    if (fill && !(place || query).trim()) {
      setQuery(fill);
      setPlace(fill);
    }
  };

  const finalPlace = (place || query).trim();
  const save = () => {
    if (!finalPlace) return;
    onSave({ id: initial?.id ?? Date.now(), time, place: finalPlace, type, duration, notes: notes.trim() });
  };

  return (
    <div className="rounded-[10px] border border-gold/50 bg-white px-[20px] pb-[20px] pt-[18px]" role="group" aria-label={`Add stop to day ${day}`}>
      <div className="flex items-center justify-between gap-3">
        <h4 className="flex items-center gap-[8px] text-[16px] font-semibold text-ink">
          <MapPin size={18} strokeWidth={1.7} className="text-gold" />
          {initial ? `Edit Stop on Day ${day}` : `Add New Stop to Day ${day}`}
        </h4>
        <span className="text-[13px] text-muted">Step {step} of Itinerary</span>
      </div>

      {/* Location search */}
      <div className="relative mt-[18px]">
        <label className={label} htmlFor={`${uid}-q`}>
          Location Search
        </label>
        <div className={`${box} ${open || query ? "border-gold" : ""}`}>
          <Search size={17} strokeWidth={1.7} className="shrink-0 text-muted" />
          <input
            id={`${uid}-q`}
            autoFocus
            role="combobox"
            aria-expanded={suggestions.length > 0}
            aria-controls={`${uid}-list`}
            aria-autocomplete="list"
            placeholder="Search a hotel, office, restaurant or address"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPlace("");
              setOpen(true);
              setHi(0);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 120)}
            onKeyDown={(e) => {
              if (!suggestions.length) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setHi((h) => (h + 1) % suggestions.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setHi((h) => (h - 1 + suggestions.length) % suggestions.length);
              } else if (e.key === "Enter") {
                e.preventDefault();
                choose(suggestions[hi].name, suggestions[hi].type);
              } else if (e.key === "Escape") {
                setOpen(false);
              }
            }}
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-[#9C948C]"
          />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => choose("")} className="shrink-0 text-muted hover:text-ink">
              <CircleX size={16} strokeWidth={1.5} />
            </button>
          )}
        </div>
        {suggestions.length > 0 && (
          <ul
            id={`${uid}-list`}
            role="listbox"
            className="mt-[6px] rounded-[8px] border border-line bg-white p-[6px] shadow-[0_6px_16px_rgba(0,0,0,0.08)]"
          >
            {suggestions.map((s, i) => (
              <li
                key={s.name}
                role="option"
                aria-selected={i === hi}
                onMouseEnter={() => setHi(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(s.name, s.type);
                }}
                className={`flex cursor-pointer items-center gap-[10px] rounded-[6px] px-[12px] py-[9px] text-[15px] ${
                  i === hi ? "bg-[#F5F5F4] font-medium text-ink" : "text-muted"
                }`}
              >
                <MapPin size={15} strokeWidth={1.6} className={i === hi ? "text-gold" : "text-[#9C948C]"} />
                {s.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Stop type */}
      <div className="mt-[18px]">
        <span className={label}>Stop Type</span>
        <div className="flex flex-wrap gap-[8px]">
          {types.map(({ type: t, Icon }) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => pickType(t)}
              className={`flex h-[31px] items-center gap-[7px] rounded-[5px] border px-[11px] text-[14px] transition ${
                type === t ? "border-gold bg-gold text-white" : "border-line bg-white text-ink hover:border-gold"
              }`}
            >
              <Icon size={14} strokeWidth={1.7} />
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Time + duration */}
      <div className="mt-[18px] grid gap-[16px] sm:grid-cols-2">
        <div>
          <label className={label} htmlFor={`${uid}-time`}>
            Arrival Time
          </label>
          <label className={box} htmlFor={`${uid}-time`}>
            <Clock3 size={16} strokeWidth={1.7} className="shrink-0 text-ink" />
            <input
              id={`${uid}-time`}
              type={editingTime ? "time" : "text"}
              readOnly={!editingTime}
              value={editingTime ? time : fmtTime(time)}
              onFocus={() => setEditingTime(true)}
              onBlur={() => setEditingTime(false)}
              onChange={(e) => e.target.value && setTime(e.target.value)}
              className="w-full min-w-0 bg-transparent outline-none"
            />
          </label>
        </div>
        <div>
          <label className={label} htmlFor={`${uid}-dur`}>
            Stay Estimate (Duration)
          </label>
          <label className={box} htmlFor={`${uid}-dur`}>
            <Hourglass size={16} strokeWidth={1.7} className="shrink-0 text-ink" />
            <select
              id={`${uid}-dur`}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full min-w-0 cursor-pointer appearance-none bg-transparent outline-none"
            >
              {DURATIONS.map((d) => (
                <option key={d} value={d}>
                  {fmtDuration(d)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Notes */}
      <div className="mt-[18px]">
        <label className={label} htmlFor={`${uid}-notes`}>
          Notes (Optional)
        </label>
        <textarea
          id={`${uid}-notes`}
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Anything your chauffeur should know, e.g. drop-off entrance or meeting point."
          className="block h-[70px] w-full resize-none rounded-[8px] border border-line px-[12px] py-[12px] text-[15px] text-ink outline-none placeholder:text-[#9C948C] focus:border-gold"
        />
      </div>

      <div className="mt-[20px] flex items-center gap-[16px]">
        <button
          type="button"
          onClick={save}
          disabled={!finalPlace}
          className="h-[42px] rounded-[5px] bg-gold px-[24px] text-[15px] font-semibold text-white transition hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          {initial ? "Save Changes" : "Add Stop"}
        </button>
        <button type="button" onClick={onCancel} className="text-[15px] font-medium text-gold underline underline-offset-2 hover:text-gold-hover">
          Cancel
        </button>
      </div>
    </div>
  );
}
