import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { ArrowButton, Container, Photo, SectionHeader } from "./ui";
import { AppStoreBadge, GooglePlayBadge } from "./StoreBadges";
import { BrandRings } from "./BrandRings";

/** Phone positions are relative to the 1280px content column (design x − 160, y − 5834). */
export function AppPromo() {
  return (
    <section className="relative overflow-hidden bg-cream py-16 lg:h-[558px] lg:py-0">
      <Container className="relative lg:h-full">
        <div className="font-inter lg:pt-[141px]">
          <h2 className="text-[34px] font-bold leading-[42px] tracking-[-0.02em] text-ink md:text-[48px] md:leading-[56px]">
            Book Your Ride On The Go
          </h2>
          <p className="mt-[12px] max-w-[600px] text-[16px] leading-[26px] text-muted md:text-[18px] md:leading-[28px]">
            Download the Premium Transfers app for instant bookings, real-time tracking, and seamless trip management.
            Experience the luxury of premium travel at your fingertips.
          </p>
          <p className="mt-[50px] text-[18px] font-medium leading-[24px] text-ink">Get the App</p>
          <div className="mt-[10px] flex gap-[12px]">
            <GooglePlayBadge />
            <AppStoreBadge />
          </div>
        </div>

        <div className="relative mx-auto mt-12 h-[500px] w-[540px] max-w-full lg:absolute lg:left-[734px] lg:top-0 lg:mx-0 lg:mt-0 lg:h-full">
          <BrandRings className="absolute left-0 top-[-1px] w-[489px] text-gold opacity-[0.08]" />
          <div className="absolute left-[4px] top-[173px] h-[381px] w-[188px] origin-top-left rotate-[-15deg] drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
            <Image src={images.phones.app} alt="" fill sizes="188px" className="object-contain" />
          </div>
          {/* Design quirk kept on purpose: the right phone is an unrotated, stretched image clipped to a tilted outline. */}
          <div className="absolute left-[238px] top-[124px] h-[417px] w-[280px] drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
            <div className="absolute inset-0 [clip-path:polygon(98.6px_0,280px_48.7px,181.6px_417px,0_368px)]">
              <Image src={images.phones.app} alt="" fill sizes="280px" className="object-fill" />
            </div>
          </div>
          <div className="absolute left-[150px] top-[52px] h-[486px] w-[240px] drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)]">
            <Image src={images.phones.app} alt="Premium Transfers app home screen" fill sizes="240px" className="object-contain" />
          </div>
        </div>
      </Container>
    </section>
  );
}

const posts = [
  {
    date: "12 Aug 2026",
    title: "Heathrow to Central London: The Ultimate VIP Transfer Guide",
    text: "Everything you need to know about premium airport transfers - from terminal pickup protocols to choosing the right vehicle for your journey.",
    img: images.blog.heathrow,
  },
  {
    date: "28 Jul 2026",
    title: "Top 5 London Hotels Our Chauffeurs Recommend",
    text: "From The Savoy to Claridge's, discover the hotels that consistently impress our most discerning clients and why they keep coming back.",
    img: images.blog.hotels,
  },
  {
    date: "15 Jul 2026",
    title: "Wedding Day Transport: A Chauffeur's Complete Checklist",
    text: "Our senior chauffeurs share their essential planning checklist for flawless wedding day transport - timing, vehicles, and the details that matter.",
    img: images.blog.wedding,
  },
];

export function Blog() {
  return (
    <section id="blog" className="bg-cream pb-[72px] pt-[71px]">
      <Container>
        <SectionHeader
          eyebrow="Blogs"
          title="Insights from the Road"
          text="Expert tips, destination guides, and luxury travel insights from London's most trusted chauffeur service."
          action={<ArrowButton href="#blog">View blogs</ArrowButton>}
        />

        <div className="mt-[37px] grid gap-[48px] md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title}>
              <Link href="#blog" className="group block">
                <Photo src={p.img} alt={p.title} className="h-[300px] rounded-[24px]" sizes="(max-width: 768px) 100vw, 395px" />
                <p className="mt-[24px] text-[14px] font-semibold leading-[20px] tracking-[-0.01em] text-[#545971]">{p.date}</p>
                <h3 className="mt-[16px] text-[22px] font-medium leading-[30px] tracking-[-0.02em] text-[#171921] group-hover:text-gold md:text-[25px] md:leading-[32px]">
                  {p.title}
                </h3>
                <p className="mt-[15px] line-clamp-3 text-[16px] leading-[26px] text-[#545971] md:text-[18px] md:leading-[28px]">{p.text}</p>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
