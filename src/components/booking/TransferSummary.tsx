import { CalendarDays, CircleCheck, Clock3, Navigation, UserRound } from "lucide-react";
import { gbp } from "@/lib/pricing";
import { estimateMiles } from "@/lib/places";
import { longDate, shortPlace, weekday } from "@/lib/itinerary";
import { fmtTime } from "./StopEditor";
import { transferTotal, type TransferDraft, type TransferVehicle } from "@/lib/transfers";
import { Photo } from "@/components/ui";

/** Booking Summary sidebar shared by the one-way Vehicle Selection and Passenger Info pages. */

const AVG_MPH = 24; // typical London door-to-door speed (18 mi ≈ 45 min, as in the design)

export function routeStats(d: TransferDraft) {
  const miles = estimateMiles([d.pickup, ...d.stops, d.dropoff]);
  return { miles, minutes: miles === null ? null : Math.round(((miles / AVG_MPH) * 60) / 5) * 5 };
}

const fmtMinutes = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ""}`.trim());

/**
 * Illustrative route map (no map provider is connected yet). Replace with Google Maps / Mapbox
 * once an API key is available.
 */
function RouteMap({ d }: { d: TransferDraft }) {
  const { miles, minutes } = routeStats(d);
  return (
    <div className="overflow-hidden rounded-[6px] border border-line">
      <p className="flex items-center gap-[6px] border-b border-line bg-white px-[8px] py-[6px] text-[10px] text-muted">
        <Navigation size={11} className="fill-[#2563EB] text-[#2563EB]" />
        <span className="font-semibold text-ink">{minutes !== null ? fmtMinutes(minutes) : "—"}</span>
        <span className="truncate">
          • {miles !== null ? `${miles} mi` : "distance TBC"} • {shortPlace(d.pickup)} → {shortPlace(d.dropoff)}
        </span>
      </p>
      <svg viewBox="0 0 312 172" className="block h-auto w-full" role="img" aria-label={`Route from ${d.pickup} to ${d.dropoff}`}>
        <rect width="312" height="172" fill="#ECEBE8" />
        <path d="M150 0 H312 V172 H230 C215 140 190 120 170 95 C150 70 150 30 150 0Z" fill="#B9D7A0" opacity=".85" />
        <path d="M210 20 C240 40 260 30 300 55 L312 60 V0 H200Z" fill="#A6CC8A" opacity=".7" />
        <path d="M290 0 C300 40 296 90 312 120" stroke="#9CC5F2" strokeWidth="6" fill="none" />
        {[
          "M0 40 C60 50 120 30 200 60 S300 90 312 80",
          "M0 110 C80 100 140 130 220 120 S290 150 312 140",
          "M40 0 C50 60 30 120 60 172",
          "M110 0 C120 50 100 120 130 172",
          "M0 150 C60 140 100 160 160 150",
          "M180 172 C190 130 230 110 260 90",
        ].map((p) => (
          <path key={p} d={p} stroke="#fff" strokeWidth="3" fill="none" />
        ))}
        <path d="M14 0 C30 25 50 45 75 45 C110 45 150 75 190 100 C215 115 235 125 247 132" stroke="#2563EB" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {d.stops.length > 0 && <circle cx="150" cy="74" r="4" fill="#fff" stroke="#2563EB" strokeWidth="2" />}
        {[
          { x: 75, y: 45, label: shortPlace(d.pickup), anchor: "start" as const, dx: 7 },
          { x: 247, y: 132, label: shortPlace(d.dropoff), anchor: "end" as const, dx: -7 },
        ].map((pin) => (
          <g key={pin.label + pin.x}>
            <path d={`M${pin.x} ${pin.y} c-4 -6 -6 -9 -6 -12 a6 6 0 1 1 12 0 c0 3 -2 6 -6 12z`} fill="#E5322D" />
            <circle cx={pin.x} cy={pin.y - 12} r="2.2" fill="#fff" />
            <text x={pin.x + pin.dx} y={pin.y - 9} fontSize="7" fill="#1B1A18" textAnchor={pin.anchor} style={{ paintOrder: "stroke" }} stroke="#fff" strokeWidth="2">
              {pin.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function TransferSummary({
  draft,
  vehicle,
  quantity,
  button,
}: {
  draft: TransferDraft;
  vehicle: TransferVehicle | null;
  quantity: number;
  button: React.ReactNode;
}) {
  const total = vehicle ? transferTotal(vehicle, draft, quantity) : null;
  return (
    <div className="rounded-[16px] border border-line bg-white px-[24px] pb-[24px] pt-[24px]">
      <h2 className="text-[20px] font-semibold text-ink">Booking Summary</h2>
      <div className="mt-[16px]">
        <RouteMap d={draft} />
      </div>

      <div className="mt-[16px] flex gap-[12px] border-b border-dashed border-line pb-[10px]">
        <span className="mt-[6px] h-[6px] w-[6px] shrink-0 rounded-full bg-gold" />
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Pickup</p>
          <p className="mt-[2px] text-[15px] text-ink">{draft.pickup}</p>
        </div>
      </div>
      {draft.stops.map((s, i) => (
        <div key={i} className="flex gap-[12px] border-b border-dashed border-line py-[10px]">
          <span className="mt-[6px] h-[6px] w-[6px] shrink-0 rounded-full border border-gold" />
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Stop {i + 1}</p>
            <p className="mt-[2px] text-[15px] text-ink">{s}</p>
          </div>
        </div>
      ))}
      <div className="flex gap-[12px] border-b border-line py-[10px]">
        <CircleCheck size={14} className="mt-[3px] shrink-0 text-gold" />
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Destination</p>
          <p className="mt-[2px] text-[15px] text-ink">{draft.dropoff}</p>
        </div>
      </div>

      <ul className="space-y-[10px] border-b border-line py-[14px] text-[15px] text-ink">
        <li className="flex items-center gap-[12px]">
          <CalendarDays size={16} strokeWidth={1.6} className="text-muted" /> {weekday(draft.date)}, {longDate(draft.date).replace(/(\w{3})\w*( \d{4})$/, "$1$2")}
        </li>
        <li className="flex items-center gap-[12px]">
          <Clock3 size={16} strokeWidth={1.6} className="text-muted" /> {fmtTime(draft.time)} (BST)
          {draft.returnTrip && <span className="rounded-full bg-[#F8F4EA] px-[8px] py-[1px] text-[12px] text-gold">+ Return</span>}
        </li>
        <li className="flex items-center gap-[12px]">
          <UserRound size={16} strokeWidth={1.6} className="text-muted" /> {draft.passengers} {draft.passengers === 1 ? "Passenger" : "Passengers"} ·{" "}
          {draft.bags} {draft.bags === 1 ? "Bag" : "Bags"}
        </li>
      </ul>

      <div className="border-b border-line py-[16px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">Selected Vehicle</p>
        {vehicle ? (
          <div className="mt-[12px] flex items-center gap-[12px]">
            <Photo src={vehicle.img} alt={vehicle.model} className="h-[50px] w-[80px] shrink-0 rounded-[6px] bg-[#EFEFEF]" sizes="80px" />
            <div>
              <p className="text-[15px] font-medium text-ink">
                {quantity > 1 ? `${quantity} × ` : ""}
                {vehicle.model}
              </p>
              <p className="text-[13px] text-gold">Fixed Price: {gbp(vehicle.price)}</p>
            </div>
          </div>
        ) : (
          <p className="mt-[8px] text-[14px] text-muted">Choose a vehicle to see your fixed price.</p>
        )}
      </div>

      <div className="mt-[16px] flex items-center justify-between rounded-[6px] bg-[#F8F4EA] px-[12px] py-[12px]">
        <span className="text-[14px] font-medium text-ink">Est. Total Price</span>
        <span className="text-[20px] font-bold text-gold">{total !== null ? gbp(total) : "—"}</span>
      </div>
      <p className="mt-[16px] flex items-center gap-[8px] text-[11px] text-muted">
        <CircleCheck size={12} className="text-gold" /> All-inclusive rates. No hidden fees or surprises.
      </p>
      <div className="mt-[12px]">{button}</div>
    </div>
  );
}
