import Link from "next/link";
import { images } from "@/lib/images";
import { ArrowButton, Container, Photo, SectionHeader } from "./ui";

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
    text: "Multi-vehicle coordination for weddings corporate events, conferences, and tours.",
    price: "Get Quote",
    cta: "Book now →",
    img: images.services.events,
  },
];

export function Services() {
  return (
    <section id="services" className="bg-white pb-[72px] pt-[71px]">
      <Container>
        <SectionHeader
          eyebrow="Our Services"
          title="Every journey, covered"
          text="From airport pickups to multi-day chauffeur hire — the right service for every occasion."
          action={<ArrowButton href="#services">View all services</ArrowButton>}
        />

        <div className="mt-[37px] grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_0_24px_rgba(201,162,39,0.25)] lg:h-[336px]"
            >
              <div className="relative">
                <Photo src={s.img} alt={s.title} className="h-[180px]" sizes="(max-width: 1024px) 50vw, 305px" />
                <span className="absolute left-[20px] top-[166px] h-[3px] w-[40px] bg-gold-dark" />
              </div>
              <div className="flex flex-1 flex-col px-[20px] pb-[17px] pt-[17px]">
                <h3 className="text-[18px] font-semibold leading-[22px] text-ink-2">{s.title}</h3>
                <p className="mt-[10px] flex-1 text-[14px] leading-[20px] tracking-[-0.01em] text-muted">{s.text}</p>
                <div className="mt-[10px] flex items-center justify-between leading-[20px]">
                  <span className="text-[15px] font-semibold text-gold-dark">{s.price}</span>
                  <Link href="#book" className="text-[13px] font-medium text-ink-2 hover:text-gold">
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
