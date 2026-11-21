/**
 * Every photo used on the site is listed here. Files live in /public/images.
 *
 * Most photos came from the Figma prototype as 512 px previews. To sharpen one,
 * export the full-size version from Figma and save it over the same file name.
 * Set an entry to `null` to show the dark placeholder instead.
 */
export const images = {
  hero: "/images/hero.jpg" as string | null,

  fleet: {
    phantom: "/images/fleet-phantom.jpg" as string | null,
    cullinan: "/images/fleet-cullinan.jpg" as string | null,
    sClass: "/images/fleet-s-class.jpg" as string | null,
    rangeRover: "/images/fleet-range-rover.jpg" as string | null,
    vClass: "/images/fleet-v-class.jpg" as string | null,
    sprinter: "/images/fleet-sprinter.jpg" as string | null,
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

  /** App screenshots shown inside phones ("How it works" and the app promo). */
  phones: {
    trip: "/images/phone-trip.png",
    vehicle: "/images/phone-vehicle.png",
    confirmed: "/images/phone-confirmed.png",
    app: "/images/phone-app.png",
  },
};
