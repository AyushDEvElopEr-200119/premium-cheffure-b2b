import type { Stop } from "@/components/booking/StopEditor";

/**
 * The in-progress booking, carried between booking steps.
 * Kept in sessionStorage so it survives navigation and refresh but not a new browser session.
 * Replace with a server-side draft once bookings are saved to a backend.
 */
export type MultiDayDraft = {
  kind: "multi-day";
  start: string; // ISO date
  startTime?: string; // HH:MM day-1 pickup time (09:00 when not set)
  end: string; // ISO date
  days: string[]; // ISO dates
  pickup: string;
  returnToPickup: boolean;
  passengers: number;
  bags: number;
  hours: number;
  tripType: string;
  stops: Record<string, Stop[]>;
  overnight: Record<string, string>;
  vehicle?: { id: string; quantity: number };
  passenger?: PassengerDetails;
  booking?: BookingRecord;
};

export type BookingRecord = {
  reference: string; // e.g. PT-MD-2026-4851
  createdAt: string; // ISO timestamp
  method: "card" | "bank" | "corporate";
  /** "paid" only once a real payment provider confirms the deposit. */
  paymentStatus: "pending" | "paid";
  cardLast4?: string; // from the payment provider, never from our own inputs
};

/** Client-side placeholder reference. Replace with the server-issued booking ID once bookings are saved to a backend. */
export function newReference(startIso: string) {
  return `PT-MD-${startIso.slice(0, 4)}-${String(Math.floor(1000 + Math.random() * 9000))}`;
}

export type PassengerDetails = {
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneCode: string;
  phone: string;
  company: string;
  arrivalFlight: string;
  departureFlight: string;
  childSeats: string;
  wheelchair: boolean;
  notes: string;
  confirmEmail: boolean;
  smsReminders: boolean;
  shareWithPassengers: boolean;
};

const KEY = "pt-booking-draft";

export function saveDraft(draft: MultiDayDraft) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    /* storage unavailable (private mode etc.) — the flow still works within the page */
  }
}

export function loadDraft(): MultiDayDraft | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as MultiDayDraft;
    return d?.kind === "multi-day" && Array.isArray(d.days) ? d : null;
  } catch {
    return null;
  }
}
