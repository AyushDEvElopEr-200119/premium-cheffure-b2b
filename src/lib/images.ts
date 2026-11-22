/**
 * Every photo used on the site. Files live in /public/images and were exported
 * at 2x from the Figma design ("Homepage - Desktop (1600)").
 * Set an entry to `null` to show a dark placeholder instead.
 */
export const images = {
  hero: "/images/hero.jpg" as string | null,
  logo: "/images/logo.png",
  logoFooter: "/images/logo-footer.png",

  fleet: {
    phantom: "/images/fleet-phantom.jpg" as string | null,
    cullinan: "/images/fleet-cullinan.jpg" as string | null,
    sClass: "/images/fleet-s-class.jpg" as string | null,
    rangeRover: "/images/fleet-range-rover.jpg" as string | null,
  },

  services: {
    airport: "/images/service-airport.jpg" as string | null,
    city: "/images/service-city.jpg" as string | null,
    hourly: "/images/service-hourly.jpg" as string | null,
    events: "/images/service-events.jpg" as string | null,
  },

  business: {
    saloon: "/images/business-saloon.jpg" as string | null,
    van: "/images/business-van.jpg" as string | null,
    minibus: "/images/business-minibus.jpg" as string | null,
  },

  blog: {
    heathrow: "/images/blog-heathrow.jpg" as string | null,
    hotels: "/images/blog-hotels.jpg" as string | null,
    wedding: "/images/blog-wedding.jpg" as string | null,
  },

  testimonials: {
    james: "/images/testimonial-james.jpg" as string | null,
    sarah: "/images/testimonial-sarah.jpg" as string | null,
    wedding: "/images/testimonial-wedding.jpg" as string | null,
  },

  /** App screenshots (phone frame included) for "How it works" and the app promo. */
  phones: {
    trip: "/images/phone-trip.png",
    vehicle: "/images/phone-vehicle.png",
    confirmed: "/images/phone-confirmed.png",
    app: "/images/phone-app.png",
  },
};
