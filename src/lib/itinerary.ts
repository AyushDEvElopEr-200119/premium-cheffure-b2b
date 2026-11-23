import type { MultiDayDraft } from "./booking";

/** Shared helpers for showing a saved multi-day itinerary (Review & Pay, Booking Confirmed). */

export const DAY_START = "09:00";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const dateParts = (iso: string) => iso.split("-").map(Number) as [number, number, number];
/** "14 Aug" */
export const shortDate = (iso: string) => `${dateParts(iso)[2]} ${MONTHS[dateParts(iso)[1] - 1]}`;
/** "14 August 2026" */
export const longDate = (iso: string) => {
  const [y, m, d] = dateParts(iso);
  return `${d} ${LONG_MONTHS[m - 1]} ${y}`;
};
/** "Friday" */
export const weekday = (iso: string) => WEEKDAYS[new Date(`${iso}T00:00:00Z`).getUTCDay()];
/** "14 - 16 August 2026", or "30 Aug - 1 Sep 2026" across months. */
export function dateRange(days: string[]) {
  const [y1, m1, d1] = dateParts(days[0]);
  const [y2, m2, d2] = dateParts(days[days.length - 1]);
  if (days.length === 1) return longDate(days[0]);
  if (y1 === y2 && m1 === m2) return `${d1} - ${d2} ${LONG_MONTHS[m1 - 1]} ${y1}`;
  if (y1 === y2) return `${d1} ${MONTHS[m1 - 1]} - ${d2} ${MONTHS[m2 - 1]} ${y1}`;
  return `${shortDate(days[0])} ${y1} - ${shortDate(days[days.length - 1])} ${y2}`;
}

/** "Heathrow Airport, Terminal 5" → "Heathrow T5"; "The Savoy Hotel, Strand" → "The Savoy"; "ExCeL London, …" → "ExCeL". */
export function shortPlace(name: string) {
  const [head, second] = name.split(",").map((s) => s.trim());
  if (/airport/i.test(head) && second) return `${head.replace(/\s*Airport/i, "")} ${second.replace(/^Terminal\s*/i, "T")}`;
  return head.replace(/\s+(Hotel|Office District|London)$/i, "") || head;
}

export type RouteStop = { time: string; place: string };

/** A day's stops in order, including the automatic start (pickup / previous overnight) and final return. */
export function dayRoute(draft: MultiDayDraft, i: number): RouteStop[] {
  const day = draft.days[i];
  const last = i === draft.days.length - 1;
  const list = draft.stops[day] ?? [];
  const prevOvernight = i > 0 ? draft.overnight[draft.days[i - 1]] : undefined;
  // A day that already begins with a "Start from overnight" stop doesn't need the automatic start row.
  const start = list[0]?.type === "Start from overnight" ? undefined : i === 0 ? draft.pickup : prevOvernight;
  const route: RouteStop[] = [...(start ? [{ time: i === 0 ? (draft.startTime ?? DAY_START) : DAY_START, place: start }] : []), ...list.map((s) => ({ time: s.time, place: s.place }))];
  const finalDropOff = list.some((s) => s.type === "Final Drop-off");
  if (last && draft.returnToPickup && !finalDropOff && draft.pickup) {
    const [h, m] = (draft.startTime ?? DAY_START).split(":").map(Number);
    route.push({ time: `${String(h + draft.hours).padStart(2, "0")}:${String(m).padStart(2, "0")}`, place: draft.pickup });
  }
  return route;
}
