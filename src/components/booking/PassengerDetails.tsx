"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, Check, CircleChevronDown, CircleCheck, Plane, UserRound } from "lucide-react";
import { loadDraft, saveDraft, type MultiDayDraft, type PassengerDetails as Details } from "@/lib/booking";
import { VEHICLES } from "@/lib/vehicles";
import { gbp, vehicleHire } from "@/lib/pricing";
import { Photo } from "@/components/ui";
import { BookingStepper } from "./BookingChrome";

/* Values from the 1600px "Passenger Details" design. */

const EMPTY: Details = {
  title: "Mr.",
  firstName: "",
  lastName: "",
  email: "",
  phoneCode: "+44",
  phone: "",
  company: "",
  arrivalFlight: "",
  departureFlight: "",
  childSeats: "",
  wheelchair: false,
  notes: "",
  confirmEmail: true,
  smsReminders: true,
  shareWithPassengers: false,
};

const TITLES = ["Mr.", "Mrs.", "Ms.", "Miss", "Dr.", "Prof."];
const CHILD_SEATS = ["1 × Infant seat (0–12 months)", "1 × Child seat (1–4 years)", "1 × Booster seat (4–12 years)", "2 × Child seats", "Other (add in notes)"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const short = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
};
const year = (iso: string) => iso.slice(0, 4);

const labelCls = "mb-[8px] block text-[14px] font-medium text-ink";
const inputCls =
  "h-[43px] w-full rounded-[6px] border border-line bg-white px-[14px] text-[16px] text-ink outline-none transition placeholder:text-[#9C948C] focus:border-gold";
const card = "rounded-[16px] border border-line bg-white px-[20px] py-[28px] sm:px-[32px] sm:py-[32px]";

type Errors = Partial<Record<keyof Details, string>>;

function validate(d: Details): Errors {
  const e: Errors = {};
  if (!d.firstName.trim()) e.firstName = "Enter a first name";
  if (!d.lastName.trim()) e.lastName = "Enter a last name";
  if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = "Enter a valid email address";
  if (d.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number";
  return e;
}

function Field({ label, error, children, htmlFor }: { label: string; error?: string; children: React.ReactNode; htmlFor: string }) {
  return (
    <div>
      <label className={labelCls} htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error && <p className="mt-[6px] text-[13px] text-[#C2410C]">{error}</p>}
    </div>
  );
}

function Checkbox({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-[12px] text-[15px] text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        className={`flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[4px] border transition peer-focus-visible:ring-2 peer-focus-visible:ring-gold/40 ${
          checked ? "border-gold bg-gold text-white" : "border-line bg-white"
        }`}
        aria-hidden
      >
        {checked && <Check size={13} strokeWidth={3} />}
      </span>
      <span className={checked ? "" : "text-muted"}>{children}</span>
    </label>
  );
}

export function PassengerDetails() {
  const router = useRouter();
  const [draft, setDraft] = useState<MultiDayDraft | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [d, setD] = useState<Details>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);

  useEffect(() => {
    const saved = loadDraft();
    setDraft(saved);
    if (saved?.passenger) setD({ ...EMPTY, ...saved.passenger });
    setLoaded(true);
  }, []);

  const set = <K extends keyof Details>(k: K, v: Details[K]) => {
    setD((prev) => {
      const next = { ...prev, [k]: v };
      if (tried) setErrors(validate(next));
      if (draft) saveDraft({ ...draft, passenger: next });
      return next;
    });
  };

  const vehicle = VEHICLES.find((v) => v.id === draft?.vehicle?.id);
  const quantity = draft?.vehicle?.quantity ?? 1;

  const submit = () => {
    setTried(true);
    const e = validate(d);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`pd-${first}`)?.focus();
      return;
    }
    if (draft) saveDraft({ ...draft, passenger: d });
    router.push("/booking/review");
  };

  if (!loaded) return <main className="min-h-[70vh] bg-[#F8F8F7]" aria-busy="true" />;

  if (!draft || !vehicle) {
    return (
      <>
        <BookingStepper current={3} />
        <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F8F7] px-4 py-16">
          <div className="max-w-[440px] rounded-[16px] border border-line bg-white p-[28px] text-center">
            <h1 className="text-[22px] font-bold text-ink">{draft ? "Choose your vehicle first" : "Start with your trip details"}</h1>
            <p className="mt-[8px] text-[14px] text-muted">We need your trip and vehicle before passenger details.</p>
            <Link
              href={draft ? "/booking/vehicle" : "/booking/multi-day"}
              className="mt-[18px] inline-flex h-[42px] items-center gap-[6px] rounded-[8px] bg-gold px-[20px] text-[15px] font-semibold text-white hover:bg-gold-hover"
            >
              {draft ? "Choose a Vehicle" : "Plan Your Trip"} <ArrowRight size={16} />
            </Link>
          </div>
        </main>
      </>
    );
  }

  const lastDay = draft.days.length;
  const fullName = [d.title.replace(/\.$/, ""), d.firstName, d.lastName].filter(Boolean).join(" ");
  const hire = vehicleHire(vehicle, draft, quantity);

  return (
    <>
      <BookingStepper current={3} />
      <main className="bg-[#F8F8F7]">
        <div className="mx-auto grid max-w-[1328px] gap-[48px] px-4 pb-[80px] pt-[48px] sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <form
            className="min-w-0"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <h1 className="text-[30px] font-bold leading-[40px] tracking-[-0.01em] text-ink md:text-[34px] md:leading-[42px]">Passenger Details</h1>
            <p className="mt-[8px] text-[17px] text-muted">Tell us about the lead passenger and any special requirements for your journey.</p>

            {/* Lead passenger */}
            <section className={`mt-[32px] ${card}`}>
              <h2 className="text-[19px] font-semibold text-ink">Lead Passenger</h2>
              <div className="mt-[24px] grid gap-[16px] sm:grid-cols-[200px_1fr_1fr]">
                <Field label="Title*" htmlFor="pd-title">
                  <div className="relative">
                    <select id="pd-title" value={d.title} onChange={(e) => set("title", e.target.value)} className={`${inputCls} cursor-pointer appearance-none pr-[40px]`}>
                      {TITLES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                    <CircleChevronDown size={17} strokeWidth={1.7} className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 text-ink" />
                  </div>
                </Field>
                <Field label="First Name*" htmlFor="pd-firstName" error={errors.firstName}>
                  <input id="pd-firstName" autoComplete="given-name" value={d.firstName} onChange={(e) => set("firstName", e.target.value)} className={inputCls} aria-invalid={!!errors.firstName} />
                </Field>
                <Field label="Last Name*" htmlFor="pd-lastName" error={errors.lastName}>
                  <input id="pd-lastName" autoComplete="family-name" value={d.lastName} onChange={(e) => set("lastName", e.target.value)} className={inputCls} aria-invalid={!!errors.lastName} />
                </Field>
              </div>
              <div className="mt-[16px] grid gap-[16px] sm:grid-cols-2">
                <Field label="Email Address*" htmlFor="pd-email" error={errors.email}>
                  <input id="pd-email" type="email" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} className={inputCls} aria-invalid={!!errors.email} />
                </Field>
                <Field label="Phone Number*" htmlFor="pd-phone" error={errors.phone}>
                  <div className="flex h-[43px] items-center rounded-[6px] border border-line bg-white text-[16px] focus-within:border-gold">
                    <select
                      aria-label="Country code"
                      value={d.phoneCode}
                      onChange={(e) => set("phoneCode", e.target.value)}
                      className="h-full cursor-pointer appearance-none border-r border-line bg-transparent pl-[14px] pr-[10px] text-muted outline-none"
                    >
                      {["+44", "+1", "+33", "+49", "+971", "+65", "+91"].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                    <input
                      id="pd-phone"
                      type="tel"
                      autoComplete="tel-national"
                      value={d.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      className="h-full w-full min-w-0 bg-transparent px-[10px] text-ink outline-none"
                      aria-invalid={!!errors.phone}
                    />
                  </div>
                </Field>
              </div>
              <div className="mt-[16px]">
                <Field label="Company Name (Optional)" htmlFor="pd-company">
                  <input id="pd-company" autoComplete="organization" value={d.company} onChange={(e) => set("company", e.target.value)} className={inputCls} />
                </Field>
              </div>
            </section>

            {/* Flight tracking */}
            <section className="mt-[32px] rounded-[16px] border border-gold/25 bg-[#F8F4EA] px-[20px] py-[28px] sm:px-[32px] sm:py-[32px]">
              <h2 className="flex items-center gap-[12px] text-[19px] font-semibold text-ink">
                <Plane size={20} strokeWidth={1.6} className="text-gold" /> Flight Tracking &amp; Terminal Details
              </h2>
              <p className="mt-[16px] text-[14px] leading-[22px] text-muted">
                We monitor your flights for delays and adjust pickup times automatically. Complimentary wait time is calculated from your actual flight
                touchdown time.
              </p>
              <div className="mt-[16px] grid gap-[16px] sm:grid-cols-2">
                <Field label="Day 1 Arrival Flight Number" htmlFor="pd-arrivalFlight">
                  <input id="pd-arrivalFlight" placeholder="e.g. BA 2490" value={d.arrivalFlight} onChange={(e) => set("arrivalFlight", e.target.value.toUpperCase())} className={inputCls} />
                </Field>
                <Field label={`Day ${lastDay} Departure Flight Number`} htmlFor="pd-departureFlight">
                  <input id="pd-departureFlight" placeholder="e.g. BA 2491" value={d.departureFlight} onChange={(e) => set("departureFlight", e.target.value.toUpperCase())} className={inputCls} />
                </Field>
              </div>
            </section>

            {/* Special requirements */}
            <section className={`mt-[32px] ${card}`}>
              <h2 className="text-[19px] font-semibold text-ink">Special Requirements (Optional)</h2>
              <div className="mt-[24px] grid gap-[16px] sm:grid-cols-2">
                <Field label="Child Seats" htmlFor="pd-childSeats">
                  <div className="relative">
                    <select
                      id="pd-childSeats"
                      value={d.childSeats}
                      onChange={(e) => set("childSeats", e.target.value)}
                      className={`${inputCls} cursor-pointer appearance-none pr-[40px] ${d.childSeats ? "" : "text-muted"}`}
                    >
                      <option value="">None selected</option>
                      {CHILD_SEATS.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                    <CircleChevronDown size={17} strokeWidth={1.7} className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 text-ink" />
                  </div>
                </Field>
                <div>
                  <span className={labelCls}>Wheelchair Accessible Vehicle</span>
                  <div className="flex h-[43px] items-center justify-between gap-3">
                    <span className="text-[15px] text-muted">Require accessible ramp/lift</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={d.wheelchair}
                      aria-label="Wheelchair accessible vehicle"
                      onClick={() => set("wheelchair", !d.wheelchair)}
                      className={`relative h-[28px] w-[50px] rounded-full border transition ${d.wheelchair ? "border-gold bg-gold" : "border-line bg-[#EDEDEC]"}`}
                    >
                      <span className={`absolute top-[2px] h-[22px] w-[22px] rounded-full bg-white shadow transition-all ${d.wheelchair ? "left-[24px]" : "left-[2px]"}`} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-[20px]">
                <Field label="Additional Notes" htmlFor="pd-notes">
                  <textarea
                    id="pd-notes"
                    rows={3}
                    value={d.notes}
                    onChange={(e) => set("notes", e.target.value)}
                    placeholder="Refreshments, newspapers, temperature, or anything else your chauffeur should know."
                    className="block h-[100px] w-full resize-none rounded-[6px] border border-line px-[16px] py-[16px] text-[15px] text-ink outline-none placeholder:text-[#9C948C] focus:border-gold"
                  />
                </Field>
              </div>
            </section>

            {/* Communication */}
            <section className={`mt-[32px] ${card}`}>
              <h2 className="text-[19px] font-semibold text-ink">Communication Preferences</h2>
              <div className="mt-[24px] space-y-[16px]">
                <Checkbox checked={d.confirmEmail} onChange={(v) => set("confirmEmail", v)}>
                  Send booking confirmation via email
                </Checkbox>
                <Checkbox checked={d.smsReminders} onChange={(v) => set("smsReminders", v)}>
                  Send daily itinerary reminders via SMS
                </Checkbox>
                <Checkbox checked={d.shareWithPassengers} onChange={(v) => set("shareWithPassengers", v)}>
                  Send to additional passenger(s)
                </Checkbox>
              </div>
            </section>

            {tried && Object.keys(errors).length > 0 && (
              <p role="alert" className="mt-[20px] text-[14px] font-medium text-[#C2410C]">
                Please complete the highlighted fields to continue.
              </p>
            )}
            <button
              type="submit"
              className="mt-[32px] flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[8px] bg-[#BC9634] text-[18px] font-semibold text-white transition hover:bg-gold-hover"
            >
              Continue to Review &amp; Quote <ArrowRight size={20} strokeWidth={1.8} />
            </button>
          </form>

          {/* Summary */}
          <aside className="lg:sticky lg:top-[24px] lg:self-start">
            <div className="rounded-[16px] border border-line bg-white px-[24px] pb-[24px] pt-[24px]">
              <h2 className="text-[20px] font-semibold text-ink">Booking Summary</h2>
              <div className="mt-[12px] flex gap-[12px] border-b border-dashed border-line pb-[12px] pt-[8px]">
                <span className="mt-[15px] h-[6px] w-[6px] shrink-0 rounded-full bg-gold" />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Trip Type</p>
                  <p className="mt-[3px] text-[15px] font-medium text-ink">Multi-Day Hire</p>
                </div>
              </div>
              {[
                {
                  icon: <CalendarDays size={16} strokeWidth={1.6} />,
                  label: "Dates & Duration",
                  value: `${short(draft.days[0])} - ${short(draft.days.at(-1) as string)} ${year(draft.days[0])} (${lastDay} ${lastDay === 1 ? "Day" : "Days"})`,
                },
                { icon: <UserRound size={16} strokeWidth={1.6} />, label: "Lead Passenger", value: d.firstName || d.lastName ? fullName : "—" },
              ].map((r) => (
                <div key={r.label} className="flex gap-[12px] border-b border-dashed border-line py-[12px]">
                  <span className="mt-[13px] shrink-0 text-muted">{r.icon}</span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{r.label}</p>
                    <p className="mt-[3px] text-[15px] font-medium text-ink">{r.value}</p>
                  </div>
                </div>
              ))}
              <div className="flex gap-[12px] border-b border-line py-[12px]">
                <span className="mt-[13px] shrink-0 text-muted">
                  <UserRound size={16} strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Email &amp; Phone</p>
                  <p className="mt-[3px] break-all text-[14px] text-ink">{d.email || "—"}</p>
                  {d.phone && (
                    <p className="text-[14px] text-muted">
                      {d.phoneCode} {d.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="border-b border-line py-[16px]">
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

              <div className="mt-[16px] rounded-[8px] bg-[#F8F4EA] px-[12px] py-[12px]">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-ink">{lastDay}-Day Total</span>
                  <span className="text-[19px] font-bold text-gold">{gbp(hire)}</span>
                </div>
                <p className="mt-[4px] text-[11px] text-muted">All-inclusive rates. No hidden fees.</p>
              </div>
              <button
                type="button"
                onClick={submit}
                className="mt-[20px] h-[38px] w-full rounded-[6px] bg-gold text-[15px] font-semibold text-white transition hover:bg-gold-hover"
              >
                Continue to Review &amp; Quote
              </button>
              <Link href="/booking/vehicle" className="mt-[12px] flex items-center justify-center gap-[6px] text-[13px] text-muted hover:text-gold">
                <CircleCheck size={13} /> Change vehicle
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
