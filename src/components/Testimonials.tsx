import { images } from "@/lib/images";
import { Container, Eyebrow, Photo, Stars } from "./ui";
import { BrandMark } from "./BrandMark";

const reviews = [
  {
    quote:
      "Exceptional service from start to finish. The driver was waiting for us at arrivals with a name board, and the car was immaculate. Best transfer service in London.",
    name: "James W.",
    tag: "Airport Transfer",
    img: images.testimonials.james,
    position: "55% center",
  },
  {
    quote:
      "We use Premium Transfers for all our corporate events. The coordination for 12 vehicles was flawless. Punctual, professional, and our clients were very impressed.",
    name: "Sarah M.",
    tag: "Corporate Event",
    img: images.testimonials.sarah,
    position: "52% center",
  },
  {
    quote:
      "Booked a chauffeur for our wedding day. The S-Class was stunning, driver was in full uniform, and everything ran like clockwork. Worth every penny.",
    name: "David & Emma R.",
    tag: "Wedding",
    img: images.testimonials.wedding,
    position: "64% center",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#141414] py-20">
      <BrandMark className="pointer-events-none absolute -right-20 top-0 w-[560px] text-white/[0.04]" />
      <Container className="relative">
        <Eyebrow>Testimonials</Eyebrow>
        <h2 className="mt-3 flex flex-wrap items-baseline gap-x-2 text-3xl font-semibold tracking-tight text-white md:text-[34px]">
          Loved by thousands
          <span className="text-[13px] font-normal text-white/50">
            <span className="text-gold">★ 4.9</span> from 2,400+ reviews
          </span>
        </h2>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] overflow-hidden rounded-xl bg-[#222]"
            >
              <Photo
                src={r.img}
                alt={r.name}
                position={r.position}
                className="min-h-[300px]"
                sizes="(max-width: 1024px) 40vw, 150px"
              />
              <div className="flex flex-col p-5">
                <span className="font-serif text-4xl leading-none text-white/80">66</span>
                <Stars className="mt-3 text-[11px]" />
                <blockquote className="mt-3 flex-1 text-[12px] leading-relaxed text-white/80">“{r.quote}”</blockquote>
                <figcaption className="mt-4 border-t border-white/10 pt-3">
                  <p className="text-[13px] font-medium text-white">{r.name}</p>
                  <p className="text-[11px] text-gold">{r.tag}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
