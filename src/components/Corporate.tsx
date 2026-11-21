import Link from "next/link";
import { ArrowRight, CarFront, Clock, FileText, Headset, ReceiptText, UserCheck, Users, UsersRound } from "lucide-react";
import { images } from "@/lib/images";
import { Container, Eyebrow, GoldButton, Photo } from "./ui";

const features = [
  {
    icon: Users,
    title: "Professional Meet-and-Greet, Every Time",
    text: "A dedicated chauffeur waits inside the terminal with a name board, assists with luggage, and escorts your executive to the vehicle. No calling around, no waiting in the pickup zone.",
    cta: "Speak with our team",
  },
  {
    icon: Clock,
    title: "Flight Monitoring & Waiting Time Included",
    text: "We track every inbound flight in real time and adjust pickup automatically for early or delayed arrivals. Waiting time is built into airport collections as standard, so delays don't mean extra charges.",
    cta: "Get in touch",
  },
  {
    icon: CarFront,
    title: "Executive Vehicles for Senior Leadership",
    text: "Mercedes S-Class, BMW 7 Series, and comparable executive vehicles, maintained to a consistent standard across the fleet – not just the vehicle that happens to be free.",
    cta: "Talk to a specialist",
  },
  {
    icon: ReceiptText,
    title: "Fixed Corporate Rates, Monthly Invoicing",
    text: "Pre-agreed account rates with no surge pricing, consolidated into a single monthly invoice with full ride-level detail – ready to reconcile against cost centres or drop straight into your accounting system.",
    cta: "Request more details",
  },
  {
    icon: Headset,
    title: "24/7 Booking & Operational Support",
    text: "A live team is reachable around the clock for bookings, changes, and on-the-day issues – not a ticket queue. Built for teams travelling across time zones.",
    cta: "Connect with support",
  },
  {
    icon: UserCheck,
    title: "A Dedicated Account Manager",
    text: "One named point of contact who knows your business, your travel patterns, and your Senior Leadership Team's preferences – for service reviews, escalations, and account changes.",
    cta: "Contact an advisor",
  },
  {
    icon: UsersRound,
    title: "Book for Executives and Visitors, with Full Visibility",
    text: "Assistants and EAs can book and manage travel on behalf of senior employees and visiting guests through one portal, with permission levels and live ride tracking for every trip on the account.",
    cta: "Start a conversation",
  },
  {
    icon: FileText,
    title: "Clear Cancellation and Waiting Charges",
    text: "Cancellation windows and any waiting charges beyond the included allowance are set out upfront in your account terms – no ambiguity, no surprise line items on the invoice.",
    cta: "View terms",
  },
];

export function Corporate() {
  return (
    <section className="bg-[#f6f7f9] py-20">
      <Container>
        <Eyebrow className="!normal-case !tracking-normal text-[12px]">FOR BUSINESS</Eyebrow>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-[34px]">
          Corporate Account for Senior
        </h2>
        <p className="mt-3 max-w-3xl text-[14px] text-muted">
          Reliable airport transfers, meet-and-greet, and executive travel for your Senior Leadership Team – with the
          consistency larger providers often can&apos;t match.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text, cta }) => (
            <article
              key={title}
              className="flex flex-col rounded-2xl bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.05)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-gold/30 bg-cream text-gold">
                <Icon size={15} />
              </span>
              <h3 className="mt-4 text-[15px] font-semibold leading-snug text-ink">{title}</h3>
              <p className="mt-2 flex-1 text-[12px] leading-relaxed text-muted">{text}</p>
              <Link
                href="#contact"
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-md border border-gold px-3 py-1.5 text-[12px] font-medium text-gold transition hover:bg-gold hover:text-white"
              >
                {cta} <ArrowRight size={12} />
              </Link>
            </article>
          ))}
        </div>

        <div id="contact" className="mt-8 rounded-2xl border border-line bg-white px-6 py-10 text-center">
          <h3 className="text-[22px] font-semibold text-ink">
            Get Indicative Rates: City of London ↔ Heathrow, Gatwick &amp; London City
          </h3>
          <p className="mt-2 text-[13px] text-muted">
            Tell us your typical volumes and we&apos;ll send indicative corporate pricing for your core routes within 24
            hours.
          </p>
          <GoldButton className="mt-5">Request Indicative Rates</GoldButton>
        </div>
      </Container>
    </section>
  );
}

const perks = [
  { title: "Centralised Billing", text: "One invoice for all rides across the business" },
  { title: "Book for Guests", text: "Seamlessly arrange premium travel for key clients" },
  { title: "Volume Discounts", text: "Unlock preferential rates for frequent business travel" },
  { title: "Cost Centre Tracking", text: "Assign rides to specific projects or departments" },
  { title: "Dedicated Manager", text: "24h personal support from a London logistics expert" },
];

const teamVehicles = [
  {
    title: "Executive Saloon",
    text: "Mercedes S-Class S580, ideal for business meetings and airport transfers",
    img: images.business.saloon,
  },
  {
    title: "Luxury Van",
    text: "Mercedes V-Class, perfect for team travel and client entertainment",
    img: images.business.van,
  },
  {
    title: "Group Transport",
    text: "Mercedes Minibus, corporate events and conference shuttles",
    img: images.business.minibus,
  },
];

export function Business() {
  return (
    <section id="business" className="bg-white py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-[12px] font-semibold text-gold">FOR BUSINESS</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-[34px]">
            Premium travel for your team
          </h2>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
            Centralised billing, guest bookings, volume discounts, and a dedicated account manager for your business.
          </p>

          <ol className="mt-8 space-y-4">
            {perks.map((p, i) => (
              <li key={p.title} className="flex items-center gap-5">
                <span className="w-7 text-[22px] font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[14px] font-semibold text-ink">{p.title}</span>
                  <span className="block text-[12px] text-muted">{p.text}</span>
                </span>
              </li>
            ))}
          </ol>

          <GoldButton href="#contact" className="mt-8">
            Contact Sales
          </GoldButton>
        </div>

        <div className="space-y-4">
          {teamVehicles.map((v) => (
            <article
              key={v.title}
              className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden rounded-xl border border-line bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              <Photo src={v.img} alt={v.title} className="min-h-[160px]" sizes="(max-width: 1024px) 40vw, 220px" />
              <div className="flex flex-col justify-center p-5">
                <h3 className="text-[17px] font-semibold text-ink">{v.title}</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
