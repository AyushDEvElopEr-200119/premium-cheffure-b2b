import { images } from "@/lib/images";
import { Container, Eyebrow, Photo, Stars } from "./ui";
import { BrandRings } from "./BrandRings";

const reviews = [
  {
    quote:
      "Exceptional service from start to finish. The driver was waiting for us at arrivals with a name board, and the car was immaculate. Best transfer service in London.",
    name: "James W.",
    tag: "Airport Transfer",
    img: images.testimonials.james,
  },
  {
    quote:
      "We use Premium Transfers for all our corporate events. The coordination for 12 vehicles was flawless. Punctual, professional, and our clients were very impressed.",
    name: "Sarah M.",
    tag: "Corporate Event",
    img: images.testimonials.sarah,
  },
  {
    quote:
      "Booked a chauffeur for our wedding day. The S-Class was stunning, driver was in full uniform, and everything ran like clockwork. Worth every penny.",
    name: "David & Emma R.",
    tag: "Wedding",
    img: images.testimonials.wedding,
  },
];

function QuoteMark() {
  return (
    <svg width="26" height="22" viewBox="0 0 26 22" fill="none" aria-hidden>
      <g stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1.3 11.4h6.8c1.8 0 3 1.4 3 3v3.8c0 1.6-1.2 3-3 3H4.3c-1.7 0-3-1.4-3-3v-6.8Zm0 0C1.3 4.3 2.6 3.2 6.6.8" />
        <path d="M14.9 11.4h6.8c1.8 0 3 1.4 3 3v3.8c0 1.6-1.2 3-3 3h-3.8c-1.7 0-3-1.4-3-3v-6.8Zm0 0c0-7.1 1.3-8.2 5.3-10.6" />
      </g>
    </svg>
  );
}

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-ink-2 pb-[72px] pt-[71px]">
      <BrandRings className="pointer-events-none absolute left-[calc(50%+327px)] top-0 hidden w-[489px] text-white opacity-5 lg:block" />
      <Container className="relative">
        <Eyebrow>Testimonials</Eyebrow>
        <div className="mt-[13px] flex flex-wrap items-center">
          <h2 className="text-[28px] font-semibold leading-[36px] tracking-[-0.01em] text-white md:text-[32px] md:leading-[40px] md:tracking-normal">
            Loved by thousands
          </h2>
          <span className="ml-[3px] text-[14px] font-semibold leading-[20px] text-gold-dark">★ 4.9</span>
          <span className="ml-[8px] text-[14px] leading-[20px] text-[#999999]">from 2,400+ reviews</span>
        </div>

        <div className="mt-[28px] grid gap-[20px] lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="grid h-[320px] grid-cols-[150px_minmax(0,1fr)] overflow-hidden rounded-[12px] bg-[#1B1A18]">
              <Photo src={r.img} alt={r.name} className="h-full" sizes="150px" />
              <div className="px-[20px] pt-[23px]">
                <QuoteMark />
                <Stars className="mt-[19px] text-gold-dark" size={11} />
                <blockquote className="mt-[11px] text-[14px] leading-[22px] text-[#BFBFBF]">&quot;{r.quote}&quot;</blockquote>
                <span className="mt-[10px] block h-px w-[40px] bg-gold-dark/30" />
                <figcaption className="mt-[9px]">
                  <p className="text-[14px] font-semibold leading-[20px] text-white">{r.name}</p>
                  <p className="mt-px text-[12px] leading-[16px] text-gold-dark">{r.tag}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
