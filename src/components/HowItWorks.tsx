import Image from "next/image";
import { CarFront, Route, ShieldCheck } from "lucide-react";
import { images } from "@/lib/images";
import { Container, GoldButton, SectionHeading } from "./ui";
import { BrandMark } from "./BrandMark";

const steps = [
  {
    icon: Route,
    title: "Enter your trip",
    text: "Tell us pickup, destination, date, and passengers. Takes just 30 seconds.",
    screen: images.phones.trip,
    alt: "Booking form on the Premium Transfers app",
  },
  {
    icon: CarFront,
    title: "Choose your vehicle",
    text: "Compare vehicles side by side with transparent, fixed pricing. No hidden fees.",
    screen: images.phones.vehicle,
    alt: "Vehicle selection screen on the Premium Transfers app",
  },
  {
    icon: ShieldCheck,
    title: "Ride in comfort",
    text: "Your chauffeur arrives on time. Track in real-time and enjoy the journey.",
    screen: images.phones.confirmed,
    alt: "Booking confirmed screen on the Premium Transfers app",
  },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-white pb-20 pt-6">
      <BrandMark className="pointer-events-none absolute -right-40 top-40 w-[620px] text-black/[0.04]" />
      <Container className="relative">
        <SectionHeading
          eyebrow="How it works"
          title="Book in under 60 seconds"
          text="Three simple steps to your perfect ride. Premium, transparently priced, and tailored precisely to your schedule."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text, screen, alt }) => (
            <article
              key={title}
              className="rounded-2xl border border-line bg-white px-4 pb-6 pt-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-cream text-gold">
                <Icon size={18} />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{text}</p>
              <div className="relative mx-auto mt-6 aspect-[171/354] w-[200px]">
                <Image src={screen} alt={alt} fill sizes="200px" className="object-contain" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <GoldButton href="#book">Book Now</GoldButton>
        </div>
      </Container>
    </section>
  );
}
