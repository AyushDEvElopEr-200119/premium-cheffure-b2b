import { images } from "./images";

/**
 * One-way transfer search + fleet. Prices are the fixed one-way fares shown in the
 * "Vehicle Selection (one-way)" design (Heathrow T5 → The Savoy). They are placeholders:
 * real fares should come from a pricing service based on the route.
 */

export type TransferCategory = "Saloon" | "SUV" | "Van" | "Special";

export type FeatureIcon = "wifi" | "water" | "glass" | "usb" | "seat" | "leather" | "space" | "ac" | "comfort" | "roof" | "heat" | "audio" | "eco" | "bolt" | "star" | "lounge" | "climate" | "doors" | "luggage" | "bar" | "divider" | "shield" | "lock" | "driver";

export type TransferVehicle = {
  id: string;
  class: string; // "First Class"
  model: string; // "Mercedes S-Class S580"
  category: TransferCategory;
  pax: number;
  bags: number;
  price: number; // fixed one-way fare, GBP
  img: string | null;
  features: { label: string; icon?: FeatureIcon }[];
  recommended?: boolean;
};

const img = (n: string) => `/images/transfer/${n}.jpg`;

export const TRANSFER_GALLERY = [1, 2, 3, 4, 5, 6].map((n) => img(`thumb${n}`));

export const TRANSFER_FLEET: TransferVehicle[] = [
  {
    id: "s580",
    class: "First Class",
    model: "Mercedes S-Class S580",
    category: "Saloon",
    pax: 3,
    bags: 2,
    price: 85,
    img: images.fleet.sClass,
    features: [{ label: "WiFi" }, { label: "Water" }, { label: "Privacy Glass" }, { label: "USB" }],
    recommended: true,
  },
  {
    id: "v-class",
    class: "Business Van",
    model: "Mercedes V-Class",
    category: "Van",
    pax: 6,
    bags: 4,
    price: 110,
    img: images.business.van,
    features: [
      { label: "Conference Seating", icon: "seat" },
      { label: "Leather", icon: "leather" },
      { label: "Extra Space", icon: "space" },
    ],
  },
  {
    id: "camry",
    class: "Economy",
    model: "Toyota Camry or similar",
    category: "Saloon",
    pax: 3,
    bags: 2,
    price: 35,
    img: img("camry"),
    features: [{ label: "AC", icon: "ac" }, { label: "Water" }, { label: "Standard Comfort", icon: "comfort" }],
  },
  {
    id: "x5",
    class: "Premium SUV",
    model: "BMW X5 or Range Rover",
    category: "SUV",
    pax: 3,
    bags: 2,
    price: 75,
    img: img("x5"),
    features: [
      { label: "Spacious Cabin", icon: "space" },
      { label: "Leather", icon: "leather" },
      { label: "Climate Control", icon: "climate" },
    ],
  },
  {
    id: "gls",
    class: "First Class SUV",
    model: "Mercedes GLS or Cadillac",
    category: "SUV",
    pax: 3,
    bags: 2,
    price: 120,
    img: img("gls"),
    features: [
      { label: "Panoramic Roof", icon: "roof" },
      { label: "Heated Seats", icon: "heat" },
      { label: "Premium Audio", icon: "audio" },
    ],
  },
  {
    id: "tesla",
    class: "Electric Premium",
    model: "Tesla Model S or EQS",
    category: "Saloon",
    pax: 4,
    bags: 2,
    price: 95,
    img: img("tesla"),
    features: [
      { label: "Zero-Emission", icon: "eco" },
      { label: "Supercharger", icon: "bolt" },
      { label: "Premium Interior", icon: "leather" },
    ],
  },
  {
    id: "sprinter-vip",
    class: "Luxury Van",
    model: "Mercedes Sprinter VIP",
    category: "Van",
    pax: 8,
    bags: 8,
    price: 145,
    img: img("sprinter"),
    features: [{ label: "VIP Lounge", icon: "lounge" }, { label: "Climate Control", icon: "climate" }, { label: "USB Ports" }],
  },
  {
    id: "minibus",
    class: "Minibus",
    model: "Mercedes Sprinter 12-16 passengers",
    category: "Van",
    pax: 16,
    bags: 12,
    price: 180,
    img: img("minibus"),
    features: [
      { label: "Group Seating", icon: "seat" },
      { label: "Luggage Racks", icon: "luggage" },
      { label: "Legroom", icon: "space" },
    ],
  },
  {
    id: "alphard",
    class: "Executive MPV",
    model: "Toyota Alphard or similar",
    category: "Van",
    pax: 6,
    bags: 5,
    price: 130,
    img: img("alphard"),
    features: [
      { label: "Sliding Doors", icon: "doors" },
      { label: "Comfort Seating", icon: "comfort" },
      { label: "Ample Luggage", icon: "luggage" },
    ],
  },
  {
    id: "limousine",
    class: "Stretch Limousine",
    model: "Lincoln Town Car stretch",
    category: "Special",
    pax: 8,
    bags: 4,
    price: 210,
    img: img("lincoln"),
    features: [{ label: "Bar Area", icon: "bar" }, { label: "Privacy Divider" }, { label: "Premium Sound", icon: "audio" }],
  },
  {
    id: "s-guard",
    class: "Armoured Vehicle",
    model: "Mercedes S-Guard",
    category: "Special",
    pax: 3,
    bags: 2,
    price: 260,
    img: img("sguard"),
    features: [
      { label: "Ballistic Protection", icon: "shield" },
      { label: "Secure Comms", icon: "lock" },
      { label: "Pro Driver", icon: "driver" },
    ],
  },
];

export type TransferDraft = {
  kind: "one-way";
  pickup: string;
  dropoff: string;
  stops: string[];
  date: string; // ISO date
  time: string; // HH:MM
  passengers: number;
  bags: number;
  returnTrip: boolean;
  vehicle?: { id: string; quantity: number };
  passenger?: TransferPassenger;
};

export type TransferPassenger = {
  isMainPassenger: boolean;
  firstName: string;
  lastName: string;
  email: string;
  phoneCode: string;
  phone: string;
  whatsapp: boolean;
  sms: boolean;
  amenities: string[];
  notes: string;
  airline: string;
  flightNumber: string;
  meeting: "meet-greet" | "curbside";
  createAccount: boolean;
};

/** Total for the chosen vehicle(s), doubled when a return journey is added. */
export const transferTotal = (v: TransferVehicle, d: Pick<TransferDraft, "returnTrip">, quantity = 1) => v.price * quantity * (d.returnTrip ? 2 : 1);

const KEY = "pt-transfer-draft";

export function saveTransfer(d: TransferDraft) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* storage unavailable — the page still works without persistence */
  }
}

export function loadTransfer(): TransferDraft | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    const d = raw ? (JSON.parse(raw) as TransferDraft) : null;
    return d?.kind === "one-way" ? d : null;
  } catch {
    return null;
  }
}
