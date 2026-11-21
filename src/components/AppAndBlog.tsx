import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { ArrowButton, Container, Photo, SectionHeading } from "./ui";
import { AppStoreBadge, GooglePlayBadge } from "./StoreBadges";

function MiniPhone({ className = "", big = false }: { className?: string; big?: boolean }) {
  return (
    <div className={`relative aspect-[164/332] drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)] ${big ? "w-[190px]" : "w-[160px]"} ${className}`}>
      <Image src={images.phones.app} alt="Premium Transfers app home screen" fill sizes="190px" className="object-contain" />
    </div>
  );
}

export function AppPromo() {
  return (
    <section className="overflow-hidden bg-cream pt-16">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-ink md:text-[38px]">Book Your Ride On The Go</h2>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted">
            Download the Premium Transfers app for instant bookings, real-time tracking, and seamless trip management.
            Experience the luxury of premium travel at your fingertips.
          </p>
          <p className="mt-8 text-[14px] font-semibold text-ink">Get the App</p>
          <div className="mt-3 flex gap-3">
            <GooglePlayBadge />
            <AppStoreBadge />
          </div>
        </div>

        <div className="relative flex h-[380px] items-start justify-center">
          <div className="absolute left-1/2 top-6 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[#efe6d4]" />
          <MiniPhone className="relative z-0 mt-10 -rotate-[10deg] translate-x-12" />
          <MiniPhone big className="relative z-10 -mt-4" />
          <MiniPhone className="relative z-0 mt-10 rotate-[10deg] -translate-x-12" />
        </div>
      </Container>
    </section>
  );
}

const posts = [
  {
    date: "12 Aug 2026",
    title: "Heathrow to Central London: The Ultimate VIP Transfer Guide",
    text: "Everything you need to know about premium airport transfers – from terminal pickup protocols to choosing the right vehicle for your journey.",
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
    text: "Our senior chauffeurs share their essential planning checklist for flawless wedding day transport – timing, vehicles, and the details that matter.",
    img: images.blog.wedding,
  },
];

export function Blog() {
  return (
    <section id="blog" className="bg-cream pb-20 pt-10">
      <Container>
        <SectionHeading
          eyebrow="Blogs"
          title="Insights from the Road"
          text="Expert tips, destination guides, and luxury travel insights from London's most trusted chauffeur service."
          action={<ArrowButton href="#blog">View blogs</ArrowButton>}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.title}>
              <Link href="#blog" className="group block">
                <Photo src={p.img} alt={p.title} className="aspect-[4/3] rounded-2xl" />
                <p className="mt-4 text-[11px] text-muted">{p.date}</p>
                <h3 className="mt-2 text-[19px] font-semibold leading-snug text-ink group-hover:text-gold">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">{p.text}</p>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
