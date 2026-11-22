import type { MultiDayDraft } from "./booking";
import type { Vehicle } from "./vehicles";

/**
 * Multi-day hire pricing, matching the Review & Pay design:
 *   S-Class £450/day × 3 days = £1,350 · parking £45 · overnight allowance £120
 *   subtotal £1,515 · 10% multi-day discount −£151.50 · total £1,363.50 · 30% deposit £409.05
 * These are placeholder business rules — confirm the real rates before launch.
 */
export const PRICING = {
  standardDayHours: 8, // a vehicle's daily rate covers this many chauffeur hours
  parkingPerDay: 15,
  overnightAllowancePerNight: 60,
  multiDayDiscount: 0.1, // "Exclusive Loyalty Benefit"
  multiDayDiscountMinDays: 3,
  depositRate: 0.3,
  balanceDueDaysBefore: 2, // "48 hours before scheduled trip"
  includedMiles: 175,
  extraMileRate: 2.5,
};

/** Day rate for the chosen hours per day (pro-rated from an 8-hour day). */
export const dayRate = (v: Vehicle, hoursPerDay: number) => Math.round((v.daily * hoursPerDay) / PRICING.standardDayHours);

export function vehicleHire(v: Vehicle, d: Pick<MultiDayDraft, "hours" | "days">, quantity = 1) {
  return dayRate(v, d.hours) * d.days.length * quantity;
}

export type Quote = {
  vehicleLabel: string;
  perDay: number;
  days: number;
  quantity: number;
  hire: number;
  parking: number;
  nights: number;
  overnight: number;
  subtotal: number;
  discount: number;
  total: number;
  deposit: number;
  balance: number;
  balanceDue: string; // ISO date
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export function quote(v: Vehicle, d: MultiDayDraft, quantity = 1): Quote {
  const days = d.days.length;
  const nights = Math.max(days - 1, 0);
  const perDay = dayRate(v, d.hours);
  const hire = perDay * days * quantity;
  const parking = PRICING.parkingPerDay * days * quantity;
  const overnight = PRICING.overnightAllowancePerNight * nights * quantity;
  const subtotal = hire + parking + overnight;
  const discount = days >= PRICING.multiDayDiscountMinDays ? round2(subtotal * PRICING.multiDayDiscount) : 0;
  const total = round2(subtotal - discount);
  const deposit = round2(total * PRICING.depositRate);
  const due = new Date(`${d.days[0]}T00:00:00Z`);
  due.setUTCDate(due.getUTCDate() - PRICING.balanceDueDaysBefore);
  return {
    vehicleLabel: `${v.tier} ${v.name}`,
    perDay,
    days,
    quantity,
    hire,
    parking,
    nights,
    overnight,
    subtotal,
    discount,
    total,
    deposit,
    balance: round2(total - deposit),
    balanceDue: due.toISOString().slice(0, 10),
  };
}

export const gbp = (n: number, pence = false) =>
  `£${n.toLocaleString("en-GB", { minimumFractionDigits: pence ? 2 : 0, maximumFractionDigits: pence ? 2 : 0 })}`;
