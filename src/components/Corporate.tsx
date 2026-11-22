import Link from "next/link";
import { CarFront, Clock3, FileText, Headset, ReceiptText, UserCheck, Users, UsersRound } from "lucide-react";
import { images } from "@/lib/images";
import { Container, GoldButton, Photo } from "./ui";

const features = [
  {
    icon: Users,
    title: "Professional Meet-and-Greet, Every Time",
    text: "A dedicated chauffeur waits inside the terminal with a name board, assists with luggage, and escorts your executive to the vehicle. No calling around, no waiting in the pickup zone.",
    cta: "Speak with our team",
  },
  {
    icon: Clock3,
    title: "Flight Monitoring & Waiting Time Included",
    text: "We track every inbound flight in real time and adjust pickup automatically for early or delayed arrivals. Waiting time is built into airport collections as standard, so delays don't mean extra charges.",
    cta: "Get in touch",
  },
  {
    icon: CarFront,
    title: "Executive Vehicles for Senior Leadership",
    text: "Mercedes S-Class, BMW 7 Series, and comparable executive vehicles, maintained to a consistent standard across the fleet - not just the vehicle that happens to be free.",
    cta: "Talk to a specialist",
  },
  {
    icon: ReceiptText,
    title: "Fixed Corporate Rates, Monthly Invoicing",
    text: "Pre-agreed account rates with no surge pricing, consolidated into a single monthly invoice with full ride-level detail - ready to reconcile against cost centres or drop straight into your accounting system.",
    cta: "Request more details",
  },
  {
    icon: Headset,
    title: "24/7 Booking & Operational Support",
    text: "A live team is reachable around the clock for bookings, changes, and on-the-day issues - not a ticket queue. Built for teams travelling across time zones.",
    cta: "Connect with support",
  },
  {
    icon: UserCheck,
    title: "A Dedicated Account Manager",
    text: "One named point of contact who knows your business, your travel patterns, and your Senior Leadership Team's preferences - for service reviews, escalations, and account changes.",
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
    text: "Cancellation windows and any waiting charges beyond the included allowance are set out upfront in your account terms - no ambiguity, no surprise line items on the invoice.",
    cta: "View terms",
  },
];

export function Corporate() {
  return (
    <section className="bg-gray-50 pb-[81px] pt-[64px] md:pt-[80px]">
      <Container>
        <p className="text-[13px] font-semibold uppercase leading-[16px] text-gold">For Business</p>
        <h2 className="mt-[16px] text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-gray-900 md:text-[32px] md:leading-[40px] md:tracking-normal">
          Corporate Account for Senior
        </h2>
        <p className="mt-[16px] text-[15px] leading-[24px] text-gray-500">
          Reliable airport transfers, meet-and-greet, and executive travel for your Senior Leadership Team - with the
          consistency larger providers often can&apos;t match.
        </p>

        <div className="mt-[64px] grid gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text, cta }, i) => (
            <article
              key={title}
              className={`flex flex-col rounded-[24px] border border-gray-200 bg-white px-[24px] pb-[20px] pt-[20px] shadow-[0_18px_40px_rgba(0,0,0,0.078)] ${
                i < 4 ? "lg:h-[334px]" : "lg:h-[312px]"
              }`}
            >
              <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] border border-gray-200 bg-gray-50 text-gold">
                <Icon size={20} strokeWidth={1.6} />
              </span>
              <h3 className="mt-[13px] text-[16px] font-bold leading-[22px] text-gray-900">{title}</h3>
              <p className="mt-[11px] text-[13px] leading-[20px] tracking-[-0.01em] text-gray-500">{text}</p>
              <Link
                href="#contact"
                className={`mt-auto inline-flex w-fit items-center gap-[10px] rounded-[10px] border border-gold bg-white pl-[16px] pr-[18px] text-[13px] font-semibold text-gold transition hover:bg-gold hover:text-white ${
                  i < 4 ? "h-[37px]" : "h-[35px]"
                }`}
              >
                {cta}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M1.5 7h10.5M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        <div id="contact" className="mt-[64px] rounded-[24px] border border-gray-200 bg-white px-6 pb-[30px] pt-[29px] text-center">
          <h3 className="text-[20px] font-bold leading-[32px] text-gray-900 md:text-[24px]">
            Get Indicative Rates: City of London ↔ Heathrow, Gatwick &amp; London City
          </h3>
          <p className="mt-[15px] text-[15px] leading-[24px] text-gray-500">
            Tell us your typical volumes and we&apos;ll send indicative corporate pricing for your core routes within 24 hours.
          </p>
          <GoldButton className="mt-[16px] h-[42px] w-[216px] rounded-[10px] text-[14px] shadow-[0_10px_24px_rgba(0,0,0,0.25)]">
            Request Indicative Rates
          </GoldButton>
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
  { title: "Executive Saloon", text: "Mercedes S-Class S580, ideal for business meetings and airport transfers", img: images.business.saloon },
  { title: "Luxury Van", text: "Mercedes V-Class, perfect for team travel and client entertainment", img: images.business.van },
  { title: "Group Transport", text: "Mercedes Minibus, corporate events and conference shuttles", img: images.business.minibus },
];

export function Business() {
  return (
    <section id="business" className="bg-white pb-[80px] pt-[64px] md:pt-[80px]">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,684px)_minmax(0,556px)] lg:gap-0">
        <div>
          <p className="text-[13px] font-semibold uppercase leading-[16px] text-gold">For Business</p>
          <h2 className="mt-[16px] text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-night md:text-[32px] md:leading-[40px] md:tracking-normal">
            Premium travel for your team
          </h2>
          <p className="mt-[16px] max-w-[580px] text-[15px] leading-[24px] text-muted">
            Centralised billing, guest bookings, volume discounts, and a dedicated account manager for your business.
          </p>

          <ol className="mt-[47px] space-y-[23px]">
            {perks.map((p, i) => (
              <li key={p.title} className="flex items-center gap-[24px]">
                <span className="text-[24px] font-semibold leading-[24px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-[16px] font-semibold leading-[22px] text-night">{p.title}</span>
                  <span className="mt-px block text-[13px] leading-[18px] text-muted">{p.text}</span>
                </span>
              </li>
            ))}
          </ol>

          <GoldButton href="#contact" className="mt-[48px] h-[42px] w-[143px] rounded-[10px] text-[14px]">
            Contact Sales
          </GoldButton>
        </div>

        <div className="space-y-[24px]">
          {teamVehicles.map((v) => (
            <article
              key={v.title}
              className="grid h-[180px] grid-cols-[minmax(0,240px)_minmax(0,1fr)] overflow-hidden rounded-[12px] border border-[#EFEFED] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.1)]"
            >
              <Photo src={v.img} alt={v.title} className="h-full" sizes="240px" />
              <div className="flex flex-col justify-center pl-[24px] pr-[24px]">
                <h3 className="text-[18px] font-semibold leading-[24px] text-night">{v.title}</h3>
                <p className="mt-[4px] text-[14px] leading-[18px] text-muted">{v.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
