"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, Eyebrow, GoldButton } from "./ui";

type QA = { q: string; a: string };

const left: QA[] = [
  {
    q: "How do I book a chauffeur with Premium Transfers?",
    a: "Booking is simple – use our online platform to select your pickup and drop-off locations, choose your preferred vehicle class, and confirm your reservation. You can also call us directly for immediate assistance. All bookings include real-time confirmation and a dedicated chauffeur assignment.",
  },
  {
    q: "What vehicles are available in your fleet?",
    a: "Our fleet includes the Mercedes S-Class, BMW 7 Series, Range Rover LWB, Mercedes V-Class, Rolls-Royce Phantom and Cullinan, Bentley Flying Spur, and fully electric options such as the Mercedes EQS.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Free cancellation and changes are available up to 24 hours before pickup. Cancellations inside 24 hours may incur a charge, which is always shown before you confirm.",
  },
  {
    q: "Do you provide airport meet and greet service?",
    a: "Yes. Every airport pickup includes meet and greet inside the arrivals hall, with your chauffeur holding a name board and assisting with luggage.",
  },
  {
    q: "Can I book a chauffeur for a wedding or special event?",
    a: "Absolutely. We provide decorated vehicles, uniformed chauffeurs, and multi-vehicle coordination for weddings, galas, and private events.",
  },
  {
    q: "Do you offer corporate accounts and invoicing?",
    a: "Yes. Corporate accounts include fixed rates, monthly consolidated invoicing, cost-centre tracking, and a dedicated account manager.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Visa, Mastercard, American Express, Google Pay, Apple Pay, and invoicing for approved corporate accounts. All card payments are 3D Secure.",
  },
  {
    q: "How far in advance should I book my transfer?",
    a: "We recommend booking at least 24 hours ahead, though we can often accommodate same-day requests depending on availability.",
  },
];

const right: QA[] = [
  {
    q: "What is your luggage policy for airport transfers?",
    a: "We accommodate standard and oversized luggage. Please specify the number of large bags, skis, or golf clubs during booking to ensure the correct vehicle is assigned.",
  },
  {
    q: "Do you provide child seats or booster seats?",
    a: "Yes, infant seats, child seats, and boosters are available free of charge. Please add them when booking.",
  },
  {
    q: "Can I request a specific route or detour?",
    a: "Of course. Add stops when booking or tell your chauffeur on the day – any additional time or distance is priced transparently.",
  },
  {
    q: "What is your waiting time policy for airport pickups?",
    a: "Airport pickups include 60 minutes of free waiting time from the moment your flight lands. We track your flight so delays are covered automatically.",
  },
  {
    q: "Do you offer group bookings for large parties?",
    a: "Yes. We coordinate multiple vehicles, vans, and minibuses for groups of any size, with a single point of contact.",
  },
  {
    q: "How do I submit special requests (e.g., water, Wi-Fi)?",
    a: "Add any special requests in the notes field during booking, or contact our support team. Complimentary water and Wi-Fi are standard in most vehicles.",
  },
  {
    q: "What insurance coverage do your drivers carry?",
    a: "All vehicles carry full commercial hire-and-reward insurance, including public liability cover for every passenger.",
  },
  {
    q: "What are the qualifications of your chauffeurs?",
    a: "Every chauffeur is TfL-licensed, DBS-checked, and professionally trained, with years of experience driving executive clients.",
  },
];

function Item({ item, open, onToggle }: { item: QA; open: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-xl border border-line bg-white shadow-[0_4px_14px_rgba(0,0,0,0.04)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-ink"
      >
        {item.q}
        <ChevronDown size={18} className={`shrink-0 transition ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[13px] leading-relaxed text-muted">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

function Column({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <Item key={item.q} item={item} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-white py-20">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <Eyebrow className="!tracking-normal">FAQ&apos;s</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-[34px]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[14px] text-muted">
            Find answers to the most common questions about our premium chauffeur services, corporate travel, and
            booking policies.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
          <Column items={left} />
          <Column items={right} />
        </div>

        <div className="mt-12 flex justify-center">
          <GoldButton href="#faq">View All FAQs</GoldButton>
        </div>
      </Container>
    </section>
  );
}
