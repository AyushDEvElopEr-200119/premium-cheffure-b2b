"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Briefcase, ChevronLeft, ChevronRight, Minus, Plus, UserRound, X } from "lucide-react";

/*
 * Date, time and passenger pickers for the hero booking card. Each opens as a dark glass panel
 * that slides up over the lower part of the card (the hero clips anything hanging below it).
 */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export const toISO = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromISO = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const addDaysISO = (iso: string, n: number) => {
  const d = fromISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
};
export const fmtDate = (iso: string) => {
  const d = fromISO(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`;
};
export const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return `${String(((h + 11) % 12) + 1).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

/** Panel shell: title, close button, Escape / outside-click to close, slide-up entrance. */
export function PickerPanel({ title, onClose, children, footer }: { title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      // Clicks on the field that opened the panel toggle it themselves.
      if (!ref.current?.contains(t) && !t.closest("[data-picker-trigger]")) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    ref.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
    // On short screens (phones), bring the whole panel into view if its bottom is off-screen.
    const r = ref.current?.getBoundingClientRect();
    // (The page's CSS scroll-behavior already makes this smooth.)
    if (r && r.bottom > window.innerHeight) window.scrollBy({ top: r.bottom - window.innerHeight + 16 });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={title}
      className="pt-picker absolute inset-x-[10px] bottom-[10px] z-30 rounded-[16px] border border-white/20 bg-[#151412]/[0.97] p-[16px] text-white shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-[24px]"
    >
      <div className="mb-[12px] flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DADADA]">{title}</p>
        <button type="button" onClick={onClose} aria-label="Close" className="flex h-[26px] w-[26px] items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white">
          <X size={14} />
        </button>
      </div>
      {children}
      {footer && <div className="mt-[14px]">{footer}</div>}
    </div>
  );
}

export function DoneButton({ onClick, children = "Done" }: { onClick: () => void; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="h-[38px] w-full rounded-[19px] bg-gold text-[14px] font-semibold text-white transition hover:bg-gold-hover">
      {children}
    </button>
  );
}

/* ---------- Calendar ---------- */

export function CalendarPicker({
  title,
  value,
  min,
  rangeStart,
  onPick,
  onClose,
}: {
  title: string;
  value: string;
  /** Earliest selectable ISO date. */
  min: string;
  /** Highlights the days between this and `value` (multi-day end date). */
  rangeStart?: string;
  onPick: (iso: string) => void;
  onClose: () => void;
}) {
  const [view, setView] = useState(() => {
    const d = fromISO(value);
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [focus, setFocus] = useState(value);
  const gridRef = useRef<HTMLDivElement>(null);

  const days = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const lead = (first.getDay() + 6) % 7; // Monday-first
    const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [...Array<null>(lead).fill(null), ...Array.from({ length: count }, (_, i) => toISO(new Date(view.getFullYear(), view.getMonth(), i + 1)))];
  }, [view]);

  const minMonth = fromISO(min);
  const canPrev = view > new Date(minMonth.getFullYear(), minMonth.getMonth(), 1);
  const shiftMonth = (n: number) => setView((v) => new Date(v.getFullYear(), v.getMonth() + n, 1));

  // Arrow-key navigation across days (and months).
  const moveFocus = (n: number) => {
    const next = addDaysISO(focus, n);
    if (next < min) return;
    setFocus(next);
    const d = fromISO(next);
    if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) setView(new Date(d.getFullYear(), d.getMonth(), 1));
  };
  useEffect(() => {
    gridRef.current?.querySelector<HTMLElement>(`[data-iso="${focus}"]`)?.focus({ preventScroll: true });
  }, [focus, view]);

  const today = toISO(new Date());

  return (
    <PickerPanel title={title} onClose={onClose}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          disabled={!canPrev}
          aria-label="Previous month"
          className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-white/15 text-white transition hover:border-gold hover:text-gold disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-white"
        >
          <ChevronLeft size={15} />
        </button>
        <p className="text-[15px] font-semibold" aria-live="polite">
          {MONTHS[view.getMonth()]} {view.getFullYear()}
        </p>
        <button
          type="button"
          onClick={() => shiftMonth(1)}
          aria-label="Next month"
          className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-white/15 text-white transition hover:border-gold hover:text-gold"
        >
          <ChevronRight size={15} />
        </button>
      </div>

      <div className="mt-[12px] grid grid-cols-7 text-center text-[10px] font-semibold uppercase tracking-[0.06em] text-white/45">
        {WEEKDAYS.map((d) => (
          <span key={d} className="py-[4px]">
            {d}
          </span>
        ))}
      </div>
      <div
        ref={gridRef}
        role="grid"
        className="mt-[2px] grid grid-cols-7 gap-y-[3px]"
        onKeyDown={(e) => {
          const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
          if (step) {
            e.preventDefault();
            moveFocus(step);
          }
        }}
      >
        {days.map((iso, i) => {
          if (!iso) return <span key={`blank-${i}`} />;
          const disabled = iso < min;
          const selected = iso === value;
          const inRange = !!rangeStart && iso > rangeStart && iso < value;
          const isStart = !!rangeStart && iso === rangeStart;
          return (
            <span key={iso} className={`flex justify-center ${inRange || isStart ? "bg-gold/15" : ""} ${isStart ? "rounded-l-full" : ""} ${selected && rangeStart ? "rounded-r-full bg-gold/15" : ""}`}>
              <button
                type="button"
                data-iso={iso}
                tabIndex={iso === focus ? 0 : -1}
                disabled={disabled}
                aria-pressed={selected}
                aria-label={fmtDate(iso)}
                onClick={() => onPick(iso)}
                className={`relative flex h-[34px] w-[34px] items-center justify-center rounded-full text-[13px] outline-none transition focus-visible:ring-2 focus-visible:ring-gold/70 ${
                  selected
                    ? "bg-gold font-semibold text-white shadow-[0_4px_12px_rgba(201,160,54,0.45)]"
                    : isStart
                      ? "border border-gold font-semibold text-gold"
                      : disabled
                        ? "cursor-not-allowed text-white/20"
                        : "text-white hover:bg-white/12"
                }`}
              >
                {Number(iso.slice(8))}
                {iso === today && !selected && <span className="absolute bottom-[4px] h-[3px] w-[3px] rounded-full bg-gold" aria-hidden />}
              </button>
            </span>
          );
        })}
      </div>
    </PickerPanel>
  );
}

/* ---------- Time ---------- */

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = [0, 15, 30, 45];

export function TimePicker({ value, onPick, onClose }: { value: string; onPick: (hhmm: string) => void; onClose: () => void }) {
  const [h24, m0] = value.split(":").map(Number);
  const [hour, setHour] = useState(((h24 + 11) % 12) + 1);
  const [minute, setMinute] = useState(MINUTES.reduce((a, b) => (Math.abs(b - m0) < Math.abs(a - m0) ? b : a)));
  const [pm, setPm] = useState(h24 >= 12);
  const hourList = useRef<HTMLDivElement>(null);

  // Centre the selected hour inside its own list (scrollIntoView would also scroll the page).
  useEffect(() => {
    const list = hourList.current;
    const sel = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (list && sel) list.scrollTop = sel.offsetTop - list.clientHeight / 2 + sel.clientHeight / 2;
  }, []);

  const result = `${String((hour % 12) + (pm ? 12 : 0)).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const chip = (on: boolean) =>
    `flex h-[34px] w-full items-center justify-center rounded-[10px] text-[14px] transition ${
      on ? "bg-gold font-semibold text-white shadow-[0_4px_12px_rgba(201,160,54,0.4)]" : "text-white/85 hover:bg-white/10"
    }`;

  return (
    <PickerPanel title="Pickup time" onClose={onClose} footer={<DoneButton onClick={() => onPick(result)}>Set {fmtTime(result)}</DoneButton>}>
      <div className="grid grid-cols-[1fr_1fr_76px] gap-[10px]">
        <div>
          <p className="mb-[6px] text-center text-[10px] uppercase tracking-[0.08em] text-white/45">Hour</p>
          <div ref={hourList} className="no-scrollbar relative h-[150px] space-y-[3px] overflow-y-auto rounded-[12px] bg-white/[0.05] p-[4px]">
            {HOURS.map((h) => (
              <button key={h} type="button" aria-pressed={h === hour} onClick={() => setHour(h)} className={chip(h === hour)} data-autofocus={h === hour ? "" : undefined}>
                {String(h).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-[6px] text-center text-[10px] uppercase tracking-[0.08em] text-white/45">Minute</p>
          <div className="space-y-[3px] rounded-[12px] bg-white/[0.05] p-[4px]">
            {MINUTES.map((m) => (
              <button key={m} type="button" aria-pressed={m === minute} onClick={() => setMinute(m)} className={chip(m === minute)}>
                {String(m).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-[6px] text-center text-[10px] uppercase tracking-[0.08em] text-white/45">&nbsp;</p>
          <div className="space-y-[3px] rounded-[12px] bg-white/[0.05] p-[4px]">
            {[false, true].map((p) => (
              <button key={String(p)} type="button" aria-pressed={pm === p} onClick={() => setPm(p)} className={chip(pm === p)}>
                {p ? "PM" : "AM"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PickerPanel>
  );
}

/* ---------- Passengers & luggage ---------- */

const MAX_PAX = 16;
const MAX_BAGS = 16;

function Counter({
  icon,
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  const btn =
    "flex h-[32px] w-[32px] items-center justify-center rounded-full border border-white/20 text-white transition hover:border-gold hover:text-gold disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-white";
  return (
    <div className="flex items-center justify-between gap-3 py-[10px]">
      <div className="flex items-center gap-[12px]">
        <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/[0.07] text-gold">{icon}</span>
        <div>
          <p className="text-[14px] font-medium">{label}</p>
          <p className="text-[11px] text-white/50">{hint}</p>
        </div>
      </div>
      <div className="flex items-center gap-[12px]" role="group" aria-label={label}>
        <button type="button" className={btn} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
          <Minus size={14} />
        </button>
        <span className="w-[20px] text-center text-[16px] font-semibold tabular-nums" aria-live="polite">
          {value}
        </span>
        <button type="button" className={btn} aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export const paxLabel = (p: number, b: number) => `${p} Pax · ${b} ${b === 1 ? "Bag" : "Bags"}`;

export function PassengersPicker({ pax, bags, onPick, onClose }: { pax: number; bags: number; onPick: (pax: number, bags: number) => void; onClose: () => void }) {
  const [p, setP] = useState(pax);
  const [b, setB] = useState(bags);
  const suggestion = p <= 3 && b <= 3 ? "Fits an executive saloon" : p <= 7 ? "We'll suggest an MPV or V-Class" : "We'll suggest a minibus or multiple cars";
  return (
    <PickerPanel title="Passengers & luggage" onClose={onClose} footer={<DoneButton onClick={() => onPick(p, b)}>Confirm · {paxLabel(p, b)}</DoneButton>}>
      <div className="divide-y divide-white/10">
        <Counter icon={<UserRound size={16} />} label="Passengers" hint="Adults and children" value={p} min={1} max={MAX_PAX} onChange={setP} />
        <Counter icon={<Briefcase size={16} />} label="Luggage" hint="Large suitcases" value={b} min={0} max={MAX_BAGS} onChange={setB} />
      </div>
      <p className="mt-[8px] rounded-[10px] bg-gold/10 px-[12px] py-[8px] text-[12px] text-[#E9D59A]">{suggestion}</p>
    </PickerPanel>
  );
}
