"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CircleCheck, Plane } from "lucide-react";
import { TRANSFER_FLEET, loadTransfer, saveTransfer, type TransferDraft, type TransferPassenger as Details } from "@/lib/transfers";
import { BookingStepper, TRANSFER_STEPS } from "./BookingChrome";
import { TransferSummary } from "./TransferSummary";

/* Values from the 1600px one-way "Passenger Information" design. */

const EMPTY: Details = {
  isMainPassenger: true,
  firstName: "",
  lastName: "",
  email: "",
  phoneCode: "+44",
  phone: "",
  whatsapp: false,
  sms: false,
  amenities: [],
  notes: "",
  airline: "",
  flightNumber: "",
  meeting: "meet-greet",
  createAccount: false,
};

const AMENITIES: { label: string; sub?: string }[] = [
  { label: "Child Seat", sub: "Age range: 0-12 years" },
  { label: "Extra Luggage" },
  { label: "WiFi on Board" },
  { label: "Bottled Water & Refreshments" },
  { label: "Wheelchair Accessible Vehicle" },
  { label: "Pet Friendly" },
  { label: "Extra Stop", sub: "Additional charges may apply" },
  { label: "Newspaper / Magazine" },
  { label: "Meet & Greet Sign" },
];

const OTP_LENGTH = 6;
const labelCls = "mb-[8px] block text-[14px] font-medium text-ink";
const inputCls =
  "h-[43px] w-full rounded-[6px] border border-line bg-white px-[14px] text-[16px] text-ink outline-none transition placeholder:text-[#9C948C] focus:border-gold";
const card = "rounded-[16px] border border-line bg-white px-[20px] py-[28px] sm:px-[32px] sm:py-[32px]";

type Errors = Partial<Record<"firstName" | "lastName" | "email" | "phone", string>>;
function validate(d: Details): Errors {
  const e: Errors = {};
  if (!d.firstName.trim()) e.firstName = "Enter a first name";
  if (!d.lastName.trim()) e.lastName = "Enter a last name";
  if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = "Enter a valid email address";
  if (d.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number";
  return e;
}

function Box({ checked, className = "" }: { checked: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition peer-focus-visible:ring-2 peer-focus-visible:ring-gold/40 ${
        checked ? "border-gold bg-gold text-white" : "border-line bg-white"
      } ${className}`}
    >
      {checked && <Check size={12} strokeWidth={3} />}
    </span>
  );
}

function Err({ msg }: { msg?: string }) {
  return msg ? <p className="mt-[6px] text-[13px] text-[#C2410C]">{msg}</p> : null;
}

export function TransferPassenger() {
  const [draft, setDraft] = useState<TransferDraft | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [d, setD] = useState<Details>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [notice, setNotice] = useState<string | null>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const saved = loadTransfer();
    setDraft(saved);
    if (saved?.passenger) setD({ ...EMPTY, ...saved.passenger });
    setLoaded(true);
  }, []);

  const set = <K extends keyof Details>(k: K, v: Details[K]) => {
    setD((prev) => {
      const next = { ...prev, [k]: v };
      if (tried) setErrors(validate(next));
      if (draft) saveTransfer({ ...draft, passenger: next });
      return next;
    });
  };
  const toggleAmenity = (a: string) => set("amenities", d.amenities.includes(a) ? d.amenities.filter((x) => x !== a) : [...d.amenities, a]);

  const sendOtp = () => {
    if (d.phone.replace(/\D/g, "").length < 7) {
      setErrors((e) => ({ ...e, phone: "Enter a valid phone number first" }));
      document.getElementById("tp-phone")?.focus();
      return;
    }
    // SMS verification isn't connected yet: no code is actually sent.
    setOtpSent(true);
    setTimeout(() => otpRefs.current[0]?.focus(), 0);
  };
  const typeOtp = (i: number, value: string) => {
    const digits = value.replace(/\D/g, "");
    const next = [...otp];
    if (digits.length > 1) {
      digits.slice(0, OTP_LENGTH - i).split("").forEach((c, j) => (next[i + j] = c));
      setOtp(next);
      otpRefs.current[Math.min(i + digits.length, OTP_LENGTH - 1)]?.focus();
      return;
    }
    next[i] = digits;
    setOtp(next);
    if (digits && i < OTP_LENGTH - 1) otpRefs.current[i + 1]?.focus();
  };

  const submit = () => {
    setTried(true);
    const e = validate(d);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`tp-${first}`)?.focus();
      return;
    }
    if (draft) saveTransfer({ ...draft, passenger: d });
    setNotice("Your details are saved. The Review & Consent page for one-way transfers is the next step still to be built.");
  };

  if (!loaded) return <main className="min-h-[70vh] bg-[#F8F8F7]" aria-busy="true" />;

  const vehicle = TRANSFER_FLEET.find((v) => v.id === draft?.vehicle?.id) ?? null;
  if (!draft || !vehicle) {
    return (
      <>
        <BookingStepper current={3} steps={TRANSFER_STEPS} />
        <main className="flex min-h-[70vh] items-center justify-center bg-[#F8F8F7] px-4 py-16">
          <div className="max-w-[440px] rounded-[16px] border border-line bg-white p-[28px] text-center">
            <h1 className="text-[22px] font-bold text-ink">{draft ? "Choose your vehicle first" : "Start with your journey"}</h1>
            <p className="mt-[8px] text-[14px] text-muted">We need your journey and vehicle before passenger details.</p>
            <Link
              href={draft ? "/booking/transfer" : "/#book"}
              className="mt-[18px] inline-flex h-[42px] items-center gap-[6px] rounded-[8px] bg-gold px-[20px] text-[15px] font-semibold text-white hover:bg-gold-hover"
            >
              {draft ? "Choose a Vehicle" : "Get Pricing"} <ArrowRight size={16} />
            </Link>
          </div>
        </main>
      </>
    );
  }

  const quantity = draft.vehicle?.quantity ?? 1;
  const someoneElse = !d.isMainPassenger;

  return (
    <>
      <BookingStepper current={3} steps={TRANSFER_STEPS} />
      <main className="bg-[#F8F8F7]">
        <div className="mx-auto grid max-w-[1328px] gap-[48px] px-4 pb-[100px] pt-[48px] sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <form
            className="min-w-0"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <h1 className="text-[30px] font-bold leading-[40px] tracking-[-0.01em] text-ink md:text-[34px] md:leading-[42px]">Passenger Information</h1>
            <p className="mt-[8px] text-[17px] text-muted">Provide passenger coordinates for seamless chauffeur tracking and greeting.</p>

            <div className="mt-[28px] flex flex-wrap items-center gap-x-[16px] gap-y-[10px]">
              <span className="text-[16px] font-medium text-ink">Are you the main passenger?</span>
              <div className="flex rounded-[8px] bg-[#F8F4EA] p-[4px]" role="radiogroup" aria-label="Are you the main passenger?">
                {[
                  { v: true, label: "Yes" },
                  { v: false, label: "No, booking for someone else" },
                ].map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    role="radio"
                    aria-checked={d.isMainPassenger === o.v}
                    onClick={() => set("isMainPassenger", o.v)}
                    className={`h-[30px] rounded-[6px] px-[16px] text-[14px] transition ${
                      d.isMainPassenger === o.v ? "bg-white font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)]" : "text-muted hover:text-ink"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <section className={`mt-[32px] ${card}`}>
              {someoneElse && <p className="mb-[20px] text-[14px] text-muted">Enter the passenger&apos;s details. Their chauffeur will contact them on the day.</p>}
              <div className="grid gap-[16px] sm:grid-cols-2">
                <div>
                  <label className={labelCls} htmlFor="tp-firstName">
                    First Name*
                  </label>
                  <input id="tp-firstName" autoComplete={someoneElse ? "off" : "given-name"} placeholder="John" value={d.firstName} onChange={(e) => set("firstName", e.target.value)} className={inputCls} aria-invalid={!!errors.firstName} />
                  <Err msg={errors.firstName} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="tp-lastName">
                    Last Name*
                  </label>
                  <input id="tp-lastName" autoComplete={someoneElse ? "off" : "family-name"} placeholder="Doe" value={d.lastName} onChange={(e) => set("lastName", e.target.value)} className={inputCls} aria-invalid={!!errors.lastName} />
                  <Err msg={errors.lastName} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="tp-email">
                    Email Address*
                  </label>
                  <input id="tp-email" type="email" autoComplete={someoneElse ? "off" : "email"} placeholder="johndoe@example.com" value={d.email} onChange={(e) => set("email", e.target.value)} className={inputCls} aria-invalid={!!errors.email} />
                  <Err msg={errors.email} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="tp-phone">
                    Phone Number*
                  </label>
                  <div className="flex gap-[8px]">
                    <div className="flex h-[43px] min-w-0 flex-1 items-center rounded-[6px] border border-line bg-white text-[16px] focus-within:border-gold">
                      <select
                        aria-label="Country code"
                        value={d.phoneCode}
                        onChange={(e) => set("phoneCode", e.target.value)}
                        className="h-[24px] cursor-pointer appearance-none border-r border-line bg-transparent pl-[14px] pr-[8px] text-muted outline-none"
                      >
                        {["+44", "+1", "+33", "+49", "+971", "+65", "+91"].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        id="tp-phone"
                        type="tel"
                        autoComplete={someoneElse ? "off" : "tel-national"}
                        placeholder="7911 123456"
                        value={d.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        className="h-full w-full min-w-0 bg-transparent px-[8px] text-ink outline-none placeholder:text-[#9C948C]"
                        aria-invalid={!!errors.phone}
                      />
                    </div>
                    <button type="button" onClick={sendOtp} className="h-[38px] shrink-0 rounded-[6px] bg-gold px-[16px] text-[13px] font-medium text-white transition hover:bg-gold-hover">
                      {otpSent ? "Resend" : "Get OTP"}
                    </button>
                  </div>
                  <Err msg={errors.phone} />
                </div>
              </div>

              <div className="mt-[24px] grid gap-[16px] sm:grid-cols-2">
                <div className="space-y-[14px] sm:pt-[8px]">
                  {(
                    [
                      ["whatsapp", "Send confirmation via WhatsApp message"],
                      ["sms", "Send confirmation via SMS"],
                    ] as const
                  ).map(([k, label]) => (
                    <label key={k} className="flex cursor-pointer items-center gap-[10px] text-[15px] text-ink">
                      <input type="checkbox" className="peer sr-only" checked={d[k]} onChange={(e) => set(k, e.target.checked)} />
                      <Box checked={d[k]} />
                      {label}
                    </label>
                  ))}
                </div>
                <div>
                  <p className="mb-[8px] text-[14px] font-medium text-ink" id="tp-otp-label">
                    Enter OTP
                  </p>
                  <div className="flex gap-[10px]" role="group" aria-labelledby="tp-otp-label">
                    {otp.map((c, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          otpRefs.current[i] = el;
                        }}
                        value={c}
                        disabled={!otpSent}
                        inputMode="numeric"
                        autoComplete={i === 0 ? "one-time-code" : "off"}
                        aria-label={`Digit ${i + 1}`}
                        placeholder="–"
                        onChange={(e) => typeOtp(i, e.target.value)}
                        onKeyDown={(e) => e.key === "Backspace" && !c && i > 0 && otpRefs.current[i - 1]?.focus()}
                        className="h-[43px] w-[43px] min-w-0 rounded-[6px] border border-line bg-white text-center text-[16px] text-ink outline-none placeholder:text-[#9C948C] focus:border-gold disabled:bg-white"
                      />
                    ))}
                  </div>
                  {otpSent && <p className="mt-[8px] text-[12px] text-muted">Phone verification isn&apos;t connected yet, so no code was sent. You can continue without it.</p>}
                </div>
              </div>
            </section>

            {/* Amenities */}
            <section className={`mt-[32px] ${card}`}>
              <h2 className="text-[18px] font-semibold text-ink">Special Amenities &amp; Requests (Optional)</h2>
              <div className="mt-[20px] grid gap-[12px] sm:grid-cols-2 xl:grid-cols-3">
                {AMENITIES.map((a) => {
                  const on = d.amenities.includes(a.label);
                  return (
                    <label
                      key={a.label}
                      className={`flex cursor-pointer items-start gap-[12px] rounded-[8px] border px-[12px] py-[12px] transition ${on ? "border-gold bg-[#FFFDF7]" : "border-line hover:border-gold/50"}`}
                    >
                      <input type="checkbox" className="peer sr-only" checked={on} onChange={() => toggleAmenity(a.label)} />
                      <Box checked={on} className="mt-[1px]" />
                      <span>
                        <span className="block text-[15px] font-medium leading-[20px] text-ink">{a.label}</span>
                        {a.sub && <span className="mt-[2px] block text-[12px] text-muted">{a.sub}</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className="mt-[24px]">
                <label className={labelCls} htmlFor="tp-notes">
                  Driver Notes &amp; Detours
                </label>
                <textarea
                  id="tp-notes"
                  value={d.notes}
                  onChange={(e) => set("notes", e.target.value)}
                  placeholder="Please keep cabin temperature cold. Need to drop off small item at the lobby first."
                  className="block h-[100px] w-full resize-none rounded-[6px] border border-line px-[16px] py-[14px] text-[15px] text-ink outline-none placeholder:text-muted focus:border-gold"
                />
              </div>
            </section>

            {/* Flight */}
            <section className="mt-[32px] rounded-[16px] border border-gold/25 bg-[#F8F4EA] px-[20px] py-[28px] sm:px-[32px] sm:py-[32px]">
              <h2 className="flex items-center gap-[12px] text-[18px] font-semibold text-ink">
                <Plane size={18} strokeWidth={1.6} className="text-gold" /> Flight Tracking &amp; Terminal Details (Optional)
              </h2>
              <p className="mt-[16px] text-[13px] leading-[17px] text-muted">
                Our operations team tracks your flight for delays automatically. Complimentary 60-minute wait time is calculated from your actual flight
                touchdown time.
              </p>
              <div className="mt-[12px] grid gap-[16px] sm:grid-cols-2">
                <div>
                  <label className={labelCls} htmlFor="tp-airline">
                    Airline
                  </label>
                  <input id="tp-airline" placeholder="British Airways" value={d.airline} onChange={(e) => set("airline", e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="tp-flight">
                    Flight Number
                  </label>
                  <input id="tp-flight" placeholder="BA114" value={d.flightNumber} onChange={(e) => set("flightNumber", e.target.value.toUpperCase())} className={inputCls} />
                </div>
              </div>
              <p className="mb-[8px] mt-[20px] text-[14px] font-medium text-ink" id="tp-meeting">
                Meeting Preference
              </p>
              <div className="grid gap-[16px] sm:grid-cols-2" role="radiogroup" aria-labelledby="tp-meeting">
                {(
                  [
                    ["meet-greet", "Meet & Greet (Arrivals Hall)"],
                    ["curbside", "Curbside Pickup"],
                  ] as const
                ).map(([v, label]) => {
                  const on = d.meeting === v;
                  return (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => set("meeting", v)}
                      className={`flex h-[42px] items-center gap-[10px] rounded-[6px] border bg-white px-[12px] text-[15px] transition ${
                        on ? "border-gold font-medium text-ink" : "border-line text-muted hover:border-gold/50"
                      }`}
                    >
                      {on && <CircleCheck size={16} strokeWidth={1.8} className="text-gold" />} {label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Account */}
            <section className={`mt-[32px] ${card}`}>
              <label className="flex cursor-pointer items-center gap-[14px]">
                <input type="checkbox" className="peer sr-only" checked={d.createAccount} onChange={(e) => set("createAccount", e.target.checked)} />
                <Box checked={d.createAccount} />
                <span className="text-[17px] font-medium text-ink">Create an account with these details for faster future bookings</span>
              </label>
              <p className="mt-[6px] text-[14px] text-muted sm:pl-[32px]">We&apos;ll use the name, email, and phone you entered above. You can set a password later.</p>
            </section>

            {tried && Object.keys(errors).length > 0 && (
              <p role="alert" className="mt-[20px] text-[14px] font-medium text-[#C2410C]">
                Please complete the highlighted fields to continue.
              </p>
            )}
            {notice && (
              <p role="status" className="mt-[20px] rounded-[8px] border border-gold/40 bg-[#FFFBEB] px-[16px] py-[12px] text-[14px] text-ink">
                {notice}
              </p>
            )}
            <button
              type="submit"
              className="mt-[32px] flex h-[52px] w-full items-center justify-center gap-[8px] rounded-[8px] bg-[#BA9634] text-[17px] font-semibold text-white transition hover:bg-gold-hover"
            >
              Proceed to Review &amp; Consent <ArrowRight size={19} strokeWidth={1.8} />
            </button>
          </form>

          <aside className="lg:sticky lg:top-[24px] lg:self-start">
            <TransferSummary
              draft={draft}
              vehicle={vehicle}
              quantity={quantity}
              button={
                <button
                  type="button"
                  onClick={submit}
                  className="h-[38px] w-full rounded-[6px] bg-gold text-[15px] font-semibold text-white transition hover:bg-gold-hover"
                >
                  Proceed to Review Your Booking
                </button>
              }
            />
            <Link href="/booking/transfer" className="mt-[12px] block text-center text-[13px] text-muted hover:text-gold">
              Change vehicle
            </Link>
          </aside>
        </div>
      </main>
    </>
  );
}
