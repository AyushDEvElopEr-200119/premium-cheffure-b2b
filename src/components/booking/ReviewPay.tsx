"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  CircleCheck,
  CreditCard,
  Info,
  Landmark,
  Lock,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { loadDraft, newReference, saveDraft, type MultiDayDraft } from "@/lib/booking";
import { VEHICLES } from "@/lib/vehicles";
import { PRICING, gbp, quote } from "@/lib/pricing";
import { estimateMiles } from "@/lib/places";
import { dateParts as parts, dayRoute, longDate, shortDate as short, shortPlace, weekday } from "@/lib/itinerary";
import { Photo } from "@/components/ui";
import { BookingStepper } from "./BookingChrome";

/* Values from the 1600px "Review & Pay" design. */

const card = "rounded-[16px] border border-line bg-white px-[20px] py-[28px] sm:px-[32px] sm:py-[32px]";
const sectionTitle = "text-[20px] font-semibold text-ink";
const editLink = "shrink-0 text-[14px] font-medium text-gold underline-offset-4 hover:underline";
const inputCls =
  "h-[43px] w-full rounded-[6px] border border-line bg-white px-[14px] text-[16px] text-ink outline-none transition placeholder:text-[#9C948C] focus:border-gold";
const labelCls = "mb-[8px] block text-[14px] font-medium text-ink";

type Method = "card" | "bank" | "corporate";
function Row({ label, value, strong, gold }: { label: React.ReactNode; value: React.ReactNode; strong?: boolean; gold?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-[10px]">
      <span className={`text-[15px] ${strong ? "font-semibold text-ink" : gold ? "text-gold" : "text-muted"}`}>{label}</span>
      <span className={`shrink-0 text-right text-[15px] ${strong ? "font-semibold text-ink" : gold ? "font-medium text-gold" : "font-medium text-ink"}`}>
        {value}
      </span>
    </div>
  );
}

export function ReviewPay() {
  const router = useRouter();
  const [draft, setDraft] = useState<MultiDayDraft | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [openDay, setOpenDay] = useState(0);
  const [method, setMethod] = useState<Method>("card");
  const [agreed, setAgreed] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setDraft(loadDraft());
    setLoaded(true);
  }, []);

  if (!loaded) return <main className="min-h-[70vh] bg-[#F8F8F7]" aria-busy="true" />;

  const vehicle = VEHICLES.find((v) => v.id === draft?.vehicle?.id);
  const p = draft?.passenger;

  if (!draft || !vehicle || !p) {
    const [href, cta, heading] = !draft
      ? ["/booking/multi-day", "Plan Your Trip", "Start with your trip details"]
      : !vehicle
        ? ["/booking/vehicle", "Choose a Vehicle", "Choose your vehicle first"]
        : ["/booking/passenger", "Add Passenger Details", "Add passenger details first"];
    return (
      <>
        <BookingStepper current={4} />
        <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F8F7] px-4 py-16">
          <div className="max-w-[440px] rounded-[16px] border border-line bg-white p-[28px] text-center">
            <h1 className="text-[22px] font-bold text-ink">{heading}</h1>
            <p className="mt-[8px] text-[14px] text-muted">We need your trip, vehicle and lead passenger before you can review and pay.</p>
            <Link
              href={href}
              className="mt-[18px] inline-flex h-[42px] items-center gap-[6px] rounded-[8px] bg-gold px-[20px] text-[15px] font-semibold text-white hover:bg-gold-hover"
            >
              {cta} <ArrowRight size={16} />
            </Link>
          </div>
        </main>
      </>
    );
  }

  const quantity = draft.vehicle?.quantity ?? 1;
  const q = quote(vehicle, draft, quantity);
  const n = draft.days.length;
  const name = [p.title, p.firstName, p.lastName].filter(Boolean).join(" ");
  const dates = `${short(draft.days[0])} - ${short(draft.days[n - 1])} ${parts(draft.days[0])[0]} (${n} ${n === 1 ? "Day" : "Days"})`;
  const vehicleOption = `${quantity > 1 ? `${quantity} × ` : ""}${vehicle.tier} – ${vehicle.name.replace(/\s+S\d+$/, "")}`;

  const pay = () => {
    if (!agreed) {
      setNotice("Please agree to the Terms of Service and Cancellation Policy to continue.");
      return;
    }
    // Online payment is not connected yet: nothing is charged and no card data leaves this page.
    // The booking is recorded with the deposit still due. Once Stripe is connected, set paymentStatus
    // to "paid" (and cardLast4 from Stripe) only after the payment succeeds.
    saveDraft({
      ...draft,
      booking: {
        reference: draft.booking?.reference ?? newReference(draft.days[0]),
        createdAt: new Date().toISOString(),
        method,
        paymentStatus: "pending",
      },
    });
    router.push("/booking/confirmed");
  };

  return (
    <>
      <BookingStepper current={4} />
      <main className="bg-[#F8F8F7]">
        <div className="mx-auto grid max-w-[1328px] gap-[48px] px-4 pb-[80px] pt-[48px] sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            <h1 className="text-[30px] font-bold leading-[40px] tracking-[-0.01em] text-ink md:text-[34px] md:leading-[42px]">Review &amp; Pay</h1>
            <p className="mt-[8px] text-[17px] text-muted">
              Review your trip details and pay the {Math.round(PRICING.depositRate * 100)}% deposit to confirm your booking.
            </p>

            {/* 1. Overview */}
            <section className={`mt-[32px] ${card}`}>
              <div className="flex items-center justify-between gap-4">
                <h2 className={sectionTitle}>1. Trip &amp; Chauffeur Overview</h2>
                <Link href="/booking/passenger" className={editLink}>
                  Edit Details
                </Link>
              </div>
              <dl className="mt-[24px] grid gap-x-[32px] gap-y-[20px] rounded-[12px] bg-[#F8F4EA] px-[20px] py-[20px] sm:grid-cols-2 sm:px-[24px]">
                {[
                  ["Trip Type", "Multi-Day Hire"],
                  ["Vehicle Option", vehicleOption],
                  ["Dates", dates],
                  ["Chauffeur Specification", "Professional, uniformed executive driver"],
                  ["Lead Passenger", name],
                  ["Contact Info", `${p.email} · ${p.phoneCode} ${p.phone}`],
                ].map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="text-[12px] font-medium uppercase tracking-[0.08em] text-muted">{k}</dt>
                    <dd className="mt-[4px] break-words text-[15px] font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 2. Itinerary */}
            <section className={`mt-[32px] ${card}`}>
              <div className="flex items-center justify-between gap-4">
                <h2 className={sectionTitle}>2. Day-by-Day Itinerary Summary</h2>
                <Link href="/booking/multi-day" className={editLink}>
                  Edit Route
                </Link>
              </div>
              <div className="mt-[24px] space-y-[12px]">
                {draft.days.map((day, i) => {
                  const route = dayRoute(draft, i);
                  const miles = estimateMiles(route.map((r) => r.place));
                  const open = openDay === i;
                  const stopCount = draft.stops[day]?.length ?? 0;
                  return (
                    <article key={day} className={`rounded-[12px] border transition ${open ? "border-gold/60" : "border-line"}`}>
                      <button
                        type="button"
                        onClick={() => setOpenDay(open ? -1 : i)}
                        aria-expanded={open}
                        className="flex w-full items-center justify-between gap-4 px-[20px] py-[16px] text-left"
                      >
                        <div className="min-w-0">
                          <p className="text-[16px] font-semibold text-ink">
                            Day {i + 1} <span className="font-normal text-muted">· {weekday(day)}, {longDate(day)}</span>
                          </p>
                          {!open && (
                            <p className="mt-[4px] truncate text-[14px] text-muted">
                              {stopCount} {stopCount === 1 ? "stop" : "stops"} · {route.map((r) => shortPlace(r.place)).join(" → ")}
                            </p>
                          )}
                        </div>
                        <span className="flex shrink-0 items-center gap-[12px] text-[14px] text-muted">
                          {!open && (
                            <span className="hidden sm:inline">
                              {miles !== null ? `${miles} mi · ` : ""}
                              {draft.hours} hrs
                            </span>
                          )}
                          <ChevronDown size={18} className={`transition ${open ? "rotate-180 text-gold" : ""}`} />
                        </span>
                      </button>
                      {open && (
                        <div className="border-t border-line px-[20px] pb-[16px] pt-[16px]">
                          <p className="flex flex-wrap items-center gap-x-[8px] gap-y-[6px] text-[15px] leading-[24px] text-ink">
                            {route.map((r, j) => (
                              <span key={j} className="inline-flex items-center gap-[8px]">
                                {j > 0 && <span className="text-gold">→</span>}
                                <span>
                                  <strong className="font-semibold">{r.time}</strong> {shortPlace(r.place)}
                                </span>
                              </span>
                            ))}
                          </p>
                          <div className="mt-[16px] grid gap-[12px] rounded-[8px] bg-[#F8F8F7] px-[16px] py-[12px] text-[14px] sm:grid-cols-3">
                            <div>
                              <p className="text-[12px] uppercase tracking-[0.08em] text-muted">Overnight</p>
                              <p className="mt-[2px] font-medium text-ink">
                                {i === n - 1 ? "Trip ends" : draft.overnight[day] ? shortPlace(draft.overnight[day]) : "Not set"}
                              </p>
                            </div>
                            <div>
                              <p className="text-[12px] uppercase tracking-[0.08em] text-muted">Distance</p>
                              <p className="mt-[2px] font-medium text-ink">{miles !== null ? `Est. ${miles} miles` : "To be confirmed"}</p>
                            </div>
                            <div>
                              <p className="text-[12px] uppercase tracking-[0.08em] text-muted">Chauffeur Hours</p>
                              <p className="mt-[2px] font-medium text-ink">{draft.hours} hours</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            {/* 3. Pricing */}
            <section className={`mt-[32px] ${card}`}>
              <h2 className={sectionTitle}>3. Pricing Breakdown &amp; Valuation</h2>
              <div className="mt-[16px]">
                <Row
                  label={`Vehicle Daily Hire (${gbp(q.perDay)}/day × ${q.days} ${q.days === 1 ? "day" : "days"}${quantity > 1 ? ` × ${quantity}` : ""})`}
                  value={gbp(q.hire, true)}
                />
                <Row label="Fuel, Congestion & ULEZ" value="Included" />
                <Row label="Parking Fees" value={gbp(q.parking, true)} />
                {q.nights > 0 && (
                  <Row label={`Overnight Chauffeur Allowance (${q.nights} ${q.nights === 1 ? "night" : "nights"})`} value={gbp(q.overnight, true)} />
                )}
                <div className="my-[6px] border-t border-line" />
                <Row label="Subtotal" value={gbp(q.subtotal, true)} strong />
                {q.discount > 0 && (
                  <Row
                    label={`Multi-Day Discount (${Math.round(PRICING.multiDayDiscount * 100)}% Exclusive Loyalty Benefit)`}
                    value={`−${gbp(q.discount, true)}`}
                    gold
                  />
                )}
                <div className="my-[6px] border-t border-line" />
                <div className="flex items-center justify-between gap-4 pt-[10px]">
                  <span className="text-[18px] font-semibold text-ink">Total Quote</span>
                  <span className="text-[28px] font-bold text-gold">{gbp(q.total, true)}</span>
                </div>
              </div>
              <p className="mt-[16px] flex gap-[10px] rounded-[8px] bg-[#F8F4EA] px-[16px] py-[12px] text-[13px] leading-[20px] text-muted">
                <Info size={16} className="mt-[2px] shrink-0 text-gold" />
                Estimated quote. Final price confirmed within 2 hours. Additional mileage over {PRICING.includedMiles} miles at £
                {PRICING.extraMileRate.toFixed(2)}/mile.
              </p>
            </section>

            {/* 4. Deposit */}
            <section className={`mt-[32px] ${card}`}>
              <h2 className={sectionTitle}>4. Deposit &amp; Payment Schedule</h2>
              <div className="mt-[20px] divide-y divide-line rounded-[12px] border border-line">
                <div className="flex items-center justify-between gap-4 px-[20px] py-[16px]">
                  <div>
                    <p className="text-[15px] font-semibold text-ink">Deposit due now ({Math.round(PRICING.depositRate * 100)}%)</p>
                    <p className="mt-[2px] text-[13px] text-muted">Secures your vehicle and chauffeur</p>
                  </div>
                  <span className="text-[20px] font-bold text-gold">{gbp(q.deposit, true)}</span>
                </div>
                <div className="flex items-center justify-between gap-4 px-[20px] py-[16px]">
                  <div>
                    <p className="text-[15px] font-semibold text-ink">Remaining balance</p>
                    <p className="mt-[2px] text-[13px] text-muted">
                      Due by {longDate(q.balanceDue)} ({PRICING.balanceDueDaysBefore * 24} hours before scheduled trip)
                    </p>
                  </div>
                  <span className="text-[18px] font-semibold text-ink">{gbp(q.balance, true)}</span>
                </div>
              </div>
              <ul className="mt-[16px] space-y-[8px] text-[14px] text-ink">
                {["Free cancellation up to 72 hours before", "Full refund if we cannot confirm your booking"].map((t) => (
                  <li key={t} className="flex items-center gap-[10px]">
                    <CircleCheck size={16} className="text-[#16A34A]" /> {t}
                  </li>
                ))}
              </ul>
            </section>

            {/* Payment method */}
            <section className={`mt-[32px] ${card}`}>
              <h2 className={sectionTitle}>Select Payment Method</h2>
              <div className="mt-[20px] grid gap-[12px] sm:grid-cols-3" role="radiogroup" aria-label="Payment method">
                {(
                  [
                    ["card", "Credit/Debit Card", CreditCard],
                    ["bank", "Bank Transfer", Landmark],
                    ["corporate", "Corporate Account", Building2],
                  ] as const
                ).map(([id, label, Icon]) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={method === id}
                    onClick={() => (setMethod(id), setNotice(null))}
                    className={`flex h-[52px] items-center justify-center gap-[10px] rounded-[8px] border text-[15px] font-medium transition ${
                      method === id ? "border-gold bg-[#F8F4EA] text-ink" : "border-line bg-white text-muted hover:border-gold/50"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.6} className={method === id ? "text-gold" : ""} /> {label}
                  </button>
                ))}
              </div>

              {method === "card" && (
                /*
                 * Visual placeholder only. These inputs are deliberately not stored, submitted or saved to the draft.
                 * Before taking real payments, replace them with Stripe Elements (or the provider's hosted fields)
                 * so card data never touches this app.
                 */
                <div className="mt-[24px] grid gap-[16px]">
                  <div>
                    <label className={labelCls} htmlFor="rp-holder">
                      Cardholder Name
                    </label>
                    <input id="rp-holder" autoComplete="off" defaultValue={name.replace(/^\S+\.?\s/, "")} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="rp-number">
                      Card Number
                    </label>
                    <div className="relative">
                      <input id="rp-number" inputMode="numeric" autoComplete="off" placeholder="0000 0000 0000 0000" className={`${inputCls} pr-[44px]`} />
                      <CreditCard size={18} className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 text-muted" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-[16px]">
                    <div>
                      <label className={labelCls} htmlFor="rp-exp">
                        Expiry Date
                      </label>
                      <input id="rp-exp" autoComplete="off" placeholder="MM / YY" className={inputCls} />
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="rp-cvv">
                        CVV
                      </label>
                      <input id="rp-cvv" inputMode="numeric" autoComplete="off" placeholder="123" className={inputCls} />
                    </div>
                  </div>
                  <p className="text-[14px] text-muted">
                    Billing Address: <span className="text-ink">Same as passenger details</span>
                  </p>
                </div>
              )}
              {method === "bank" && (
                <p className="mt-[24px] rounded-[8px] bg-[#F8F8F7] px-[16px] py-[14px] text-[14px] leading-[22px] text-muted">
                  We&apos;ll email bank details and a payment reference to <span className="text-ink">{p.email}</span>. Your booking is held for 24 hours
                  while the {gbp(q.deposit, true)} deposit clears.
                </p>
              )}
              {method === "corporate" && (
                <p className="mt-[24px] rounded-[8px] bg-[#F8F8F7] px-[16px] py-[14px] text-[14px] leading-[22px] text-muted">
                  Charge this booking to your company&apos;s account. Our corporate team will verify the account
                  {p.company ? <> for <span className="text-ink">{p.company}</span></> : null} and invoice on your agreed terms.
                </p>
              )}

              <p className="mt-[24px] flex gap-[10px] rounded-[8px] bg-[#F8F4EA] px-[16px] py-[12px] text-[13px] leading-[20px] text-muted">
                <ShieldCheck size={16} className="mt-[2px] shrink-0 text-gold" />
                Free cancellation up to 72 hours before your first pickup. Full refund if we cannot confirm your booking.
              </p>

              <label className="mt-[20px] flex cursor-pointer items-start gap-[12px] rounded-[8px] border border-line px-[16px] py-[14px] text-[14px] text-ink">
                <input type="checkbox" checked={agreed} onChange={(e) => (setAgreed(e.target.checked), setNotice(null))} className="peer sr-only" />
                <span
                  aria-hidden
                  className={`mt-[1px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[4px] border transition peer-focus-visible:ring-2 peer-focus-visible:ring-gold/40 ${
                    agreed ? "border-gold bg-gold text-white" : "border-line bg-white"
                  }`}
                >
                  {agreed && <Check size={13} strokeWidth={3} />}
                </span>
                <span>
                  I agree to the <span className="text-gold underline underline-offset-2">Terms of Service</span> and{" "}
                  <span className="text-gold underline underline-offset-2">Cancellation Policy</span>
                </span>
              </label>

              {notice && (
                <p role="status" className="mt-[16px] rounded-[8px] border border-gold/40 bg-[#FFFBEB] px-[16px] py-[12px] text-[14px] text-ink">
                  {notice}
                </p>
              )}

              <button
                type="button"
                onClick={pay}
                className="mt-[20px] flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[8px] bg-[#BC9634] text-[18px] font-semibold text-white transition hover:bg-gold-hover"
              >
                <Lock size={18} strokeWidth={1.8} />
                {method === "card" ? `Pay Deposit — ${gbp(q.deposit, true)}` : "Request Booking"}
                <ArrowRight size={20} strokeWidth={1.8} />
              </button>

              <div className="mt-[20px] flex flex-wrap items-center justify-center gap-x-[24px] gap-y-[8px] text-[13px] text-muted">
                <span className="flex items-center gap-[6px]">
                  <Lock size={14} className="text-gold" /> 256-bit SSL Encryption
                </span>
                <span className="flex items-center gap-[6px]">
                  <ShieldCheck size={14} className="text-gold" /> PCI DSS Compliant
                </span>
                <span className="flex items-center gap-[6px]">
                  <CircleCheck size={14} className="text-gold" /> Verified by Visa
                </span>
              </div>
            </section>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-[24px] lg:self-start">
            <div className="rounded-[16px] border border-line bg-white p-[24px]">
              <h2 className="text-[20px] font-semibold text-ink">Booking Summary</h2>
              {[
                { icon: <span className="block h-[6px] w-[6px] rounded-full bg-gold" />, label: "Trip Type", value: "Multi-Day Hire" },
                { icon: <CalendarDays size={16} strokeWidth={1.6} />, label: "Dates & Duration", value: dates },
              ].map((r) => (
                <div key={r.label} className="flex items-start gap-[12px] border-b border-dashed border-line py-[12px]">
                  <span className="mt-[13px] flex w-[16px] shrink-0 justify-center text-muted">{r.icon}</span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{r.label}</p>
                    <p className="mt-[3px] text-[15px] font-medium text-ink">{r.value}</p>
                  </div>
                </div>
              ))}
              <div className="border-b border-dashed border-line py-[14px]">
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Selected Vehicle</p>
                <div className="mt-[10px] flex items-center gap-[12px]">
                  <Photo src={vehicle.img} alt={vehicle.name} className="h-[50px] w-[80px] shrink-0 rounded-[6px]" sizes="80px" />
                  <div>
                    <p className="text-[15px] font-medium text-ink">
                      {quantity > 1 ? `${quantity} × ` : ""}
                      {vehicle.name}
                    </p>
                    <p className="text-[13px] text-gold">{vehicle.tier}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-[12px] border-b border-line py-[12px]">
                <span className="mt-[13px] shrink-0 text-muted">
                  <UserRound size={16} strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Primary Passenger</p>
                  <p className="mt-[3px] text-[15px] font-medium text-ink">{name}</p>
                  <p className="break-all text-[13px] text-muted">{p.email}</p>
                </div>
              </div>
              <div className="mt-[16px] space-y-[8px] rounded-[8px] bg-[#F8F4EA] px-[14px] py-[14px]">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-muted">Total Quote</span>
                  <span className="text-[16px] font-semibold text-ink">{gbp(q.total, true)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-ink">Paying Now ({Math.round(PRICING.depositRate * 100)}%)</span>
                  <span className="text-[20px] font-bold text-gold">{gbp(q.deposit, true)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={pay}
                className="mt-[16px] h-[40px] w-full rounded-[6px] bg-gold text-[15px] font-semibold text-white transition hover:bg-gold-hover"
              >
                Confirm &amp; Pay
              </button>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
