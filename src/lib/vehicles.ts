import { images } from "./images";

export type VehicleCategory = "Saloon" | "SUV" | "Van" | "Luxury";

export type Vehicle = {
  id: string;
  name: string;
  tier: string;
  category: VehicleCategory;
  pax: number;
  bags: number;
  /** Chauffeured hire per day (8 hours), GBP. Placeholder rates — confirm before launch. */
  daily: number;
  img: string | null;
  features: string[];
  recommended?: boolean;
};

/** Fleet offered on the vehicle-selection step. S-Class rate (£450/day) is from the Review & Pay design. */
export const VEHICLES: Vehicle[] = [
  {
    id: "s-class",
    name: "Mercedes S-Class S580",
    tier: "First Class",
    category: "Saloon",
    pax: 3,
    bags: 2,
    daily: 450,
    img: images.fleet.sClass,
    features: ["Wi-Fi", "Water & Charging", "Privacy Glass"],
    recommended: true,
  },
  {
    id: "executive-saloon",
    name: "Mercedes S-Class",
    tier: "Executive Saloon",
    category: "Saloon",
    pax: 3,
    bags: 2,
    daily: 400,
    img: images.business.saloon,
    features: ["Wi-Fi", "Water & Charging"],
  },
  {
    id: "range-rover",
    name: "Range Rover LWB",
    tier: "Luxury SUV",
    category: "SUV",
    pax: 4,
    bags: 3,
    daily: 600,
    img: images.fleet.rangeRover,
    features: ["Wi-Fi", "Extra Legroom", "Privacy Glass"],
  },
  {
    id: "cullinan",
    name: "Rolls-Royce Cullinan",
    tier: "Prestige SUV",
    category: "SUV",
    pax: 4,
    bags: 3,
    daily: 950,
    img: images.fleet.cullinan,
    features: ["Champagne on Request", "Starlight Headliner", "Privacy Glass"],
  },
  {
    id: "phantom",
    name: "Rolls-Royce Phantom",
    tier: "Prestige Saloon",
    category: "Luxury",
    pax: 3,
    bags: 2,
    daily: 1000,
    img: images.fleet.phantom,
    features: ["Champagne on Request", "Rear Lounge Seats", "Privacy Glass"],
  },
  {
    id: "v-class",
    name: "Mercedes V-Class",
    tier: "Luxury Van",
    category: "Van",
    pax: 7,
    bags: 7,
    daily: 500,
    img: images.business.van,
    features: ["Conference Seating", "Wi-Fi", "Water & Charging"],
  },
  {
    id: "minibus",
    name: "Mercedes Minibus",
    tier: "Group Transport",
    category: "Van",
    pax: 16,
    bags: 16,
    daily: 700,
    img: images.business.minibus,
    features: ["Group Seating", "Large Luggage Hold"],
  },
];
