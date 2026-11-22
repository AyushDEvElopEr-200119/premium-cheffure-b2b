import Image from "next/image";
import { images } from "@/lib/images";
import { Container, GoldButton } from "./ui";
import { BrandRings } from "./BrandRings";

const icon = (children: React.ReactNode) => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
    {children}
  </svg>
);

const steps = [
  {
    title: "Enter your trip",
    text: "Tell us pickup, destination, date, and passengers. Takes just 30 seconds.",
    screen: images.phones.trip,
    alt: "Trip details form in the Premium Transfers app",
    icon: icon(
      <g stroke="#C5A55A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.4 6.9c.8-3.4 5.8-3.4 6.6 0 .5 2-.8 3.7-1.9 4.7a1.8 1.8 0 0 1-2.5 0c-1.1-1-2.4-2.7-2.2-4.7Z" />
        <path d="M16.9 18.6c.8-3.4 5.9-3.4 6.6 0 .5 2-.8 3.7-1.9 4.7a1.8 1.8 0 0 1-2.5 0c-1.1-1-2.4-2.7-2.2-4.7Z" />
        <path d="M14 7.3h2.6c1.8 0 2.6 2.2 1.3 3.4l-7.8 6.8c-1.3 1.2-.5 3.4 1.3 3.4H14" />
      </g>,
    ),
  },
  {
    title: "Choose your vehicle",
    text: "Compare vehicles side by side with transparent, fixed pricing. No hidden fees.",
    screen: images.phones.vehicle,
    alt: "Vehicle selection in the Premium Transfers app",
    icon: icon(
      <path
        fill="#C5A55A"
        d="M20.5 5.8 21.8 9H23a1 1 0 0 1 0 2h-.4l.3.7c.4.8.6 1.6.6 2.5v6.6c0 1-.8 1.8-1.8 1.8h-1.4c-1 0-1.8-.8-1.8-1.8v-.9H9.5v.9c0 1-.8 1.8-1.8 1.8H6.3c-1 0-1.8-.8-1.8-1.8v-6.6c0-.9.2-1.7.6-2.5l.3-.7H5a1 1 0 1 1 0-2h1.2l1.3-3.2C8 4.7 9 4 10.2 4h7.6c1.2 0 2.2.7 2.7 1.8ZM8.4 14.5a1.2 1.2 0 1 0 0 2.4h1.7a1.2 1.2 0 0 0 0-2.4H8.4Zm9.5 0a1.2 1.2 0 1 0 0 2.4h1.7a1.2 1.2 0 0 0 0-2.4h-1.7ZM10.2 6c-.4 0-.7.2-.9.6L8 10h12l-1.3-3.4c-.2-.4-.5-.6-.9-.6h-7.6Z"
      />,
    ),
  },
  {
    title: "Ride in comfort",
    text: "Your chauffeur arrives on time. Track in real-time and enjoy the journey.",
    screen: images.phones.confirmed,
    alt: "Booking confirmed screen in the Premium Transfers app",
    icon: icon(
      <>
        <path fill="#C5A55A" d="M12.3 2.6 6.5 4.8C5.1 5.3 4 6.9 4 8.3v8.8c0 1.4.9 3.2 2 4.1l5 3.7c1.6 1.2 4.3 1.2 6 0l5-3.7c1.1-.9 2-2.7 2-4.1V8.3c0-1.4-1.1-3-2.5-3.5l-5.8-2.2c-1-.4-2.6-.4-3.4 0Z" />
        <path d="m10.3 13.8 2.2 2.2 5.3-5.3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>,
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-white pb-[80px] pt-[64px] md:pt-[80px]">
      {/* Design: logo outline at (959.4, 2501.6), 661 wide, #6C6660 @ 10% */}
      <BrandRings rings={1} className="pointer-events-none absolute left-[calc(50%+159px)] top-[384px] hidden w-[661px] text-muted opacity-10 lg:block" />
      <Container className="relative">
        <p className="text-[14px] font-semibold uppercase leading-[18px] tracking-[0.2em] text-gold-soft">How it works</p>
        <h2 className="mt-[15px] text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-ink md:text-[32px] md:leading-[40px] md:tracking-normal">
          Book in under 60 seconds
        </h2>
        <p className="mt-[17px] text-[16px] leading-[24px] text-muted md:text-[18px] md:leading-[26px]">
          Three simple steps to your perfect ride. Premium, transparently priced, and tailored precisely to your schedule.
        </p>

        <div className="mt-[50px] grid gap-[36px] md:grid-cols-3">
          {steps.map(({ title, text, screen, alt, icon: ic }) => (
            <article
              key={title}
              className="flex flex-col rounded-[24px] border border-line bg-white px-[32px] pb-[33px] pt-[31px] shadow-[0_6px_16px_rgba(0,0,0,0.1)] lg:h-[752px]"
            >
              <span className="mx-auto flex h-[56px] w-[56px] items-center justify-center rounded-[16px] bg-cream">{ic}</span>
              <h3 className="mt-[24px] text-[24px] font-semibold leading-[32px] tracking-[-0.01em] text-ink">{title}</h3>
              <p className="mt-[8px] text-[17px] leading-[24px] text-muted">{text}</p>
              <div className="relative mx-auto mt-[23px] aspect-[240/496] w-[240px]">
                <Image src={screen} alt={alt} fill sizes="240px" className="object-contain" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[48px] flex justify-center">
          <GoldButton href="#book" className="h-[44px] w-[120px] rounded-[8px] text-[16px] !font-medium">
            Book Now
          </GoldButton>
        </div>
      </Container>
    </section>
  );
}
