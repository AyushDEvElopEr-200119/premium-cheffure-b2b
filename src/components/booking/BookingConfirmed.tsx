"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Clock } from "lucide-react";
import { loadDraft, type MultiDayDraft } from "@/lib/booking";
import { VEHICLES } from "@/lib/vehicles";
import { gbp, quote } from "@/lib/pricing";
import { estimateMiles } from "@/lib/places";
import { DAY_START, dateParts, dateRange, dayRoute, longDate, shortDate, shortPlace, weekday } from "@/lib/itinerary";

/* Values from the 1600px "Booking Confirmed" design. */

const card = "rounded-[16px] border border-line bg-white px-[20px] py-[24px] sm:px-[28px] sm:py-[28px]";
const cardTitle = "text-[20px] font-semibold text-ink";
const METHOD_LABEL = { card: "Credit/Debit Card", bank: "Bank Transfer", corporate: "Corporate Account" } as const;

function SummaryRow({ label, value, gold, last }: { label: string; value: React.ReactNode; gold?: boolean; last?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-4 py-[12px] ${last ? "" : "border-b border-line"}`}>
      <span className="text-[15px] text-muted">{label}</span>
      <span className={`text-right text-[15px] font-medium ${gold ? "text-gold" : "text-ink"}`}>{value}</span>
    </div>
  );
}

/** Builds an .ics file with one event per day, from the day's first pickup for the booked chauffeur hours. */
function calendarFile(draft: MultiDayDraft, reference: string) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const esc = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const events = draft.days.map((day, i) => {
    const route = dayRoute(draft, i);
    const [h, m] = (route[0]?.time ?? DAY_START).split(":").map(Number);
    const date = day.replace(/-/g, "");
    const t = (hh: number, mm: number) => `${String(Math.min(hh, 23)).padStart(2, "0")}${String(mm).padStart(2, "0")}00`;
    return [
      "BEGIN:VEVENT",
      `UID:${reference}-day${i + 1}@premiumtransfers.co.uk`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Europe/London:${date}T${t(h, m)}`,
      `DTEND;TZID=Europe/London:${date}T${t(h + draft.hours, m)}`,
      `SUMMARY:${esc(`Premium Transfers – Day ${i + 1} chauffeur (${reference})`)}`,
      `LOCATION:${esc(route[0]?.place ?? "")}`,
      `DESCRIPTION:${esc(route.map((r) => `${r.time} ${r.place}`).join("\n"))}`,
      "END:VEVENT",
    ].join("\r\n");
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Premium Transfers//Booking//EN", "CALSCALE:GREGORIAN", ...events, "END:VCALENDAR"].join("\r\n");
}

export function BookingConfirmed() {
  const [draft, setDraft] = useState<MultiDayDraft | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [registerNote, setRegisterNote] = useState(false);

  useEffect(() => {
    setDraft(loadDraft());
    setLoaded(true);
  }, []);

  if (!loaded) return <main className="min-h-[70vh] bg-[#F8F8F7]" aria-busy="true" />;

  const vehicle = VEHICLES.find((v) => v.id === draft?.vehicle?.id);
  const p = draft?.passenger;
  const b = draft?.booking;

  if (!draft || !vehicle || !p || !b) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F8F7] px-4 py-16">
        <div className="max-w-[440px] rounded-[16px] border border-line bg-white p-[28px] text-center">
          <h1 className="text-[22px] font-bold text-ink">No booking to show</h1>
          <p className="mt-[8px] text-[14px] text-muted">Plan a multi-day trip to see your confirmation here.</p>
          <Link
            href={draft?.passenger ? "/booking/review" : "/booking/multi-day"}
            className="mt-[18px] inline-flex h-[42px] items-center gap-[6px] rounded-[8px] bg-gold px-[20px] text-[15px] font-semibold text-white hover:bg-gold-hover"
          >
            {draft?.passenger ? "Back to Review & Pay" : "Plan Your Trip"} <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  const paid = b.paymentStatus === "paid";
  const quantity = draft.vehicle?.quantity ?? 1;
  const q = quote(vehicle, draft, quantity);
  const n = draft.days.length;
  const name = [p.title.replace(/\.$/, ""), p.firstName, p.lastName].filter(Boolean).join(" ");
  const vehicleClass = `${quantity > 1 ? `${quantity} × ` : ""}${vehicle.tier} - ${vehicle.name.replace(/\s+S\d+$/, "")}`;
  const balanceDue = `${dateParts(q.balanceDue)[2]} ${shortDate(q.balanceDue).split(" ")[1]} ${dateParts(q.balanceDue)[0]}`;
  const paymentMethod = paid && b.cardLast4 ? `Visa ending •••• ${b.cardLast4}` : METHOD_LABEL[b.method];

  const steps = [
    { title: "Quote Confirmation", text: "Our team reviews your itinerary and confirms final pricing within 2 hours" },
    { title: "Chauffeur Assignment", text: `Your dedicated chauffeur for all ${n} ${n === 1 ? "day" : "days"} will be assigned 24 hours before` },
    { title: "Day-of Updates", text: "Receive SMS updates with chauffeur details and live ETA each morning" },
    {
      title: paid ? "Balance Payment" : "Deposit & Balance",
      text: paid
        ? `Remaining ${gbp(q.balance, true)} charged automatically on ${balanceDue}`
        : `Our team will contact you to take the ${gbp(q.deposit, true)} deposit. Remaining ${gbp(q.balance, true)} due by ${balanceDue}`,
    },
  ];

  const downloadCalendar = () => {
    const url = URL.createObjectURL(new Blob([calendarFile(draft, b.reference)], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${b.reference}.ics` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <main className="bg-[#F8F8F7]">
      <div className="mx-auto max-w-[1312px] px-4 pb-[80px] pt-[48px] sm:px-6 print:pt-0">
        {/* Hero */}
        <div className="text-center">
          <span className="mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#F5EEDC] text-gold">
            {paid ? (
              <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full border-[1.6px] border-gold">
                <Check size={16} strokeWidth={2} />
              </span>
            ) : (
              <Clock size={28} strokeWidth={1.6} />
            )}
          </span>
          <h1 className="mt-[20px] text-[32px] font-bold leading-[42px] tracking-[-0.01em] text-ink md:text-[40px] md:leading-[48px]">
            {paid ? "Booking Confirmed!" : "Booking Request Received"}
          </h1>
          <p className="mx-auto mt-[12px] max-w-[460px] text-[17px] leading-[20px] text-muted">
            {paid ? "Your multi-day chauffeur service has been reserved." : "Your multi-day chauffeur service is held for you."}
            <br />
            {paid ? "Confirmation" : "Reference"} <span className="font-semibold tracking-[0.02em] text-gold">#{b.reference}</span>
          </p>
          <p className="mt-[12px] break-words text-[14px] text-stone">
            {p.confirmEmail ? `A confirmation email ${paid ? "has been sent" : "will be sent"} to ${p.email}` : `We'll be in touch at ${p.email}`}
          </p>
        </div>

        {!paid && (
          <p className="mx-auto mt-[24px] max-w-[760px] rounded-[10px] border border-gold/40 bg-[#FFFBEB] px-[16px] py-[12px] text-center text-[14px] leading-[21px] text-ink">
            Online payment isn&apos;t connected yet, so no deposit has been taken. Our team will contact you to take the{" "}
            {gbp(q.deposit, true)} deposit and confirm your booking.
          </p>
        )}

        {/* Booking + payment summaries */}
        <div className="mt-[48px] grid gap-[24px] lg:grid-cols-2">
          <section className={card}>
            <h2 className={`${cardTitle} mb-[8px]`}>Booking Summary</h2>
            <SummaryRow label="Booking Reference" value={b.reference} gold />
            <SummaryRow label="Trip Type" value="Multi-Day Hire" />
            <SummaryRow label="Dates" value={`${dateRange(draft.days)} (${n} ${n === 1 ? "Day" : "Days"})`} />
            <SummaryRow label="Vehicle Class" value={vehicleClass} />
            <SummaryRow label="Lead Passenger" value={name} />
            <SummaryRow label="Contact Number" value={`${p.phoneCode} ${p.phone}`} last />
          </section>

          <section className="rounded-[16px] border border-gold/30 bg-[#F8F4EA] px-[20px] py-[24px] sm:px-[28px] sm:py-[28px]">
            <div className="mb-[8px] flex items-center justify-between gap-3">
              <h2 className={cardTitle}>Payment Summary</h2>
              <span
                className={`rounded-full px-[10px] py-[3px] text-[13px] font-medium ${paid ? "bg-[#DDF0E6] text-[#1F6B47]" : "bg-[#FDEBC8] text-[#8A5A00]"}`}
              >
                {paid ? "Deposit Paid" : "Deposit Due"}
              </span>
            </div>
            <div className="[&>div]:border-gold/20">
              <SummaryRow label="Total Quote" value={gbp(q.total, true)} />
              <SummaryRow label={paid ? "Deposit Paid" : "Deposit Due (30%)"} value={gbp(q.deposit, true)} gold />
              <SummaryRow label="Remaining Balance" value={gbp(q.balance, true)} />
              <SummaryRow label="Balance Due Date" value={longDate(q.balanceDue)} />
              <SummaryRow label="Payment Method" value={paymentMethod} last />
            </div>
          </section>
        </div>

        {/* Itinerary */}
        <section className={`mt-[24px] ${card}`}>
          <h2 className={cardTitle}>Your Custom Itinerary</h2>
          <div className="mt-[12px]">
            {draft.days.map((day, i) => {
              const route = dayRoute(draft, i);
              const miles = estimateMiles(route.map((r) => r.place));
              return (
                <div key={day} className={`flex items-start gap-[16px] py-[14px] ${i < n - 1 ? "border-b border-dashed border-line" : ""}`}>
                  <span className="mt-[6px] shrink-0 rounded-[6px] border border-gold/30 bg-[#F8F4EA] px-[11px] py-[4px] text-[14px] font-medium text-gold">
                    Day {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-muted">
                      {weekday(day).slice(0, 3)}, {shortDate(day)} • {route.length} {route.length === 1 ? "stop" : "stops"}
                      {miles !== null ? ` • ${miles} miles` : ""}
                    </p>
                    <p className="mt-[2px] text-[16px] leading-[24px] text-ink">{route.map((r) => shortPlace(r.place)).join(" → ")}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* What happens next */}
        <section className={`mt-[24px] ${card}`}>
          <h2 className={cardTitle}>What Happens Next</h2>
          <ol className="mt-[12px]">
            {steps.map((s, i) => (
              <li key={s.title} className={`flex items-center gap-[16px] py-[18px] ${i < steps.length - 1 ? "border-b border-line" : "pb-0"}`}>
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#F8F4EA] text-[15px] font-semibold text-gold">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[16px] font-semibold text-ink">{s.title}</p>
                  <p className="mt-[2px] text-[14px] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Save trip */}
        <section className={`mt-[24px] ${card} print:hidden`}>
          <h2 className="text-[17px] font-semibold text-ink">Save this trip for easy tracking</h2>
          <p className="mt-[12px] text-[15px] text-muted">Create an account with one click using your email to modify or cancel your booking easily.</p>
          <button
            type="button"
            onClick={() => setRegisterNote(true)}
            className="mt-[16px] h-[42px] rounded-[6px] bg-ink px-[24px] text-[15px] font-medium text-white transition hover:bg-black"
          >
            Save &amp; Register
          </button>
          {registerNote && (
            <p role="status" className="mt-[12px] text-[14px] text-muted">
              Accounts are coming soon. Keep your reference <span className="font-medium text-gold">{b.reference}</span> to manage this booking with our team.
            </p>
          )}
        </section>

        {/* Actions */}
        <div className="mt-[48px] grid gap-[16px] sm:grid-cols-3 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="h-[44px] rounded-[6px] border border-line bg-white text-[16px] font-medium text-ink transition hover:border-gold"
          >
            Download Itinerary PDF
          </button>
          <button
            type="button"
            onClick={downloadCalendar}
            className="h-[44px] rounded-[6px] border border-[#F3EAD3] bg-[#F8F4EA] text-[16px] font-medium text-gold transition hover:border-gold/50"
          >
            Add to Calendar
          </button>
          <Link
            href="/booking/multi-day"
            className="flex h-[44px] items-center justify-center rounded-[6px] border border-line bg-white text-[16px] font-medium text-ink transition hover:border-gold"
          >
            Modify Booking
          </Link>
        </div>

        <p className="mt-[64px] text-center text-[15px] leading-[24px] text-muted">
          Need to make changes? Contact our concierge team at{" "}
          <a href="tel:+442030260926" className="font-medium text-gold hover:underline">
            +44 20 3026 0926
          </a>{" "}
          or{" "}
          <a href="mailto:concierge@premiumtransfers.co.uk" className="break-all font-medium text-gold hover:underline">
            concierge@premiumtransfers.co.uk
          </a>{" "}
          - available 24/7.
        </p>
      </div>
    </main>
  );
}
