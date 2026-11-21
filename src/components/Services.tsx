import Link from "next/link";
import { images } from "@/lib/images";
import { ArrowButton, Container, Photo, SectionHeading } from "./ui";

const services = [
  {
    title: "Airport Transfers",
    text: "Meet & greet at arrivals, real-time flight tracking, and 60 minutes free waiting time.",
    price: "From £55",
    cta: "Select your pickup terminal",
    img: images.services.airport,
  },
  {
    title: "City Rides",
    text: "Point-to-point transfers across London and major UK cities with professional chauffeurs.",
    price: "From £35",
    cta: "Book now →",
    img: images.services.city,
  },
  {
    title: "Chauffeur by the Hour",
    text: "Your personal driver for business meetings, shopping, events, or sightseeing tours.",
    price: "From £65/hr",
    cta: "Book now →",
    img: images.services.hourly,
  },
  {
    title: "Events & Groups",
    text: "Multi-vehicle coordination for weddings, corporate events, conferences, and tours.",
    price: "Get Quote",
    cta: "Book now →",
    img: images.services.events,
  },
];

export function Services() {
  return (
    <section id="services" className="bg-white pb-20 pt-6">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Every journey, covered"
          text="From airport pickups to multi-day chauffeur hire — the right service for every occasion."
          action={<ArrowButton href="#services">View all services</ArrowButton>}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
            >
              <div className="relative">
                <Photo src={s.img} alt={s.title} className="aspect-[16/10]" />
                <span className="absolute bottom-0 left-4 h-[3px] w-10 bg-gold" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[15px] font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 flex-1 text-[12px] leading-relaxed text-muted">{s.text}</p>
                <div className="mt-4 flex items-center justify-between text-[12px]">
                  <span className="font-semibold text-gold">{s.price}</span>
                  <Link href="#book" className="font-medium text-ink hover:text-gold">
                    {s.cta}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
