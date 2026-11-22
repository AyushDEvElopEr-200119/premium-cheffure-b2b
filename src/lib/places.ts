/**
 * Built-in location suggestions for the itinerary search, with approximate coordinates
 * used for the "Est. miles" figure on each day.
 * Replace `searchPlaces` / `estimateMiles` with a real places + routing API (e.g. Google) when available.
 */
export type PlaceType =
  | "Meeting/Business"
  | "Hotel/Accommodation"
  | "Restaurant/Dining"
  | "Sightseeing"
  | "Shopping"
  | "Airport"
  | "Conference"
  | "Start from overnight"
  | "Return to overnight"
  | "Final Drop-off"
  | "Other";

export type Place = { name: string; type?: PlaceType; lat: number; lng: number };

export const PLACES: Place[] = [
  { name: "Canary Wharf, London E14", type: "Meeting/Business", lat: 51.5054, lng: -0.0235 },
  { name: "Canary Wharf Office District", type: "Meeting/Business", lat: 51.5049, lng: -0.0197 },
  { name: "Canada Water Station, London SE16", lat: 51.4982, lng: -0.0502 },
  { name: "Camden Town, London NW1", type: "Shopping", lat: 51.5392, lng: -0.1426 },
  { name: "The Savoy Hotel, Strand, London WC2R", type: "Hotel/Accommodation", lat: 51.5104, lng: -0.1205 },
  { name: "The Savoy, Strand, London WC2R", type: "Hotel/Accommodation", lat: 51.5104, lng: -0.1205 },
  { name: "The Ritz London, Piccadilly, London W1J", type: "Hotel/Accommodation", lat: 51.5072, lng: -0.1416 },
  { name: "Claridge's, Brook Street, London W1K", type: "Hotel/Accommodation", lat: 51.5125, lng: -0.1478 },
  { name: "The Dorchester, Park Lane, London W1K", type: "Hotel/Accommodation", lat: 51.5073, lng: -0.1522 },
  { name: "The Langham, Portland Place, London W1B", type: "Hotel/Accommodation", lat: 51.5179, lng: -0.1441 },
  { name: "Shangri-La The Shard, London SE1", type: "Hotel/Accommodation", lat: 51.5045, lng: -0.0865 },
  { name: "Heathrow Airport, Terminal 2", type: "Airport", lat: 51.4696, lng: -0.4504 },
  { name: "Heathrow Airport, Terminal 3", type: "Airport", lat: 51.4707, lng: -0.4569 },
  { name: "Heathrow Airport, Terminal 4", type: "Airport", lat: 51.4594, lng: -0.4468 },
  { name: "Heathrow Airport, Terminal 5", type: "Airport", lat: 51.4723, lng: -0.4889 },
  { name: "Heathrow Airport, T5", type: "Airport", lat: 51.4723, lng: -0.4889 },
  { name: "Gatwick Airport, North Terminal", type: "Airport", lat: 51.162, lng: -0.1769 },
  { name: "Gatwick Airport, South Terminal", type: "Airport", lat: 51.1563, lng: -0.1617 },
  { name: "London City Airport, E16", type: "Airport", lat: 51.5048, lng: 0.0495 },
  { name: "Stansted Airport, CM24", type: "Airport", lat: 51.886, lng: 0.2389 },
  { name: "Luton Airport, LU2", type: "Airport", lat: 51.8747, lng: -0.3683 },
  { name: "The City of London, EC2", type: "Meeting/Business", lat: 51.5155, lng: -0.0922 },
  { name: "Bishopsgate, Financial City", type: "Meeting/Business", lat: 51.5164, lng: -0.0818 },
  { name: "Liverpool Street Station, London EC2M", lat: 51.5178, lng: -0.0823 },
  { name: "King's Cross St Pancras, London N1C", lat: 51.5308, lng: -0.1238 },
  { name: "Paddington Station, London W2", lat: 51.5154, lng: -0.1755 },
  { name: "Waterloo Station, London SE1", lat: 51.5031, lng: -0.1132 },
  { name: "ExCeL London, Royal Victoria Dock", type: "Conference", lat: 51.5081, lng: 0.0295 },
  { name: "Olympia London, Hammersmith Road W14", type: "Conference", lat: 51.4963, lng: -0.2101 },
  { name: "The O2, Peninsula Square, London SE10", type: "Sightseeing", lat: 51.503, lng: 0.0032 },
  { name: "Wembley Stadium, London HA9", type: "Sightseeing", lat: 51.556, lng: -0.2796 },
  { name: "Buckingham Palace, London SW1A", type: "Sightseeing", lat: 51.5014, lng: -0.1419 },
  { name: "Tower of London, EC3N", type: "Sightseeing", lat: 51.5081, lng: -0.0759 },
  { name: "Westminster Abbey, London SW1P", type: "Sightseeing", lat: 51.4993, lng: -0.1273 },
  { name: "The British Museum, Great Russell Street WC1B", type: "Sightseeing", lat: 51.5194, lng: -0.127 },
  { name: "Windsor Castle, Berkshire", type: "Sightseeing", lat: 51.4839, lng: -0.6044 },
  { name: "Bicester Village, Oxfordshire", type: "Shopping", lat: 51.8925, lng: -1.1528 },
  { name: "Covent Garden, London WC2E", type: "Shopping", lat: 51.5117, lng: -0.124 },
  { name: "Harrods, Knightsbridge, London SW1X", type: "Shopping", lat: 51.4994, lng: -0.1632 },
  { name: "Oxford Street, London W1", type: "Shopping", lat: 51.5152, lng: -0.1419 },
  { name: "Bond Street, Mayfair, London W1S", type: "Shopping", lat: 51.5126, lng: -0.1449 },
  { name: "The Ivy, West Street, London", type: "Restaurant/Dining", lat: 51.5129, lng: -0.1281 },
  { name: "Mayfair, London W1", type: "Restaurant/Dining", lat: 51.5098, lng: -0.1476 },
  { name: "Soho, London W1D", type: "Restaurant/Dining", lat: 51.5136, lng: -0.1365 },
  { name: "Borough Market, London SE1", type: "Restaurant/Dining", lat: 51.5055, lng: -0.091 },
  { name: "Southbank Centre, London SE1", type: "Sightseeing", lat: 51.5069, lng: -0.1166 },
];

/** Case-insensitive match on any word start, best (prefix) matches first. */
export function searchPlaces(query: string, limit = 3): Place[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const scored = PLACES.map((p) => {
    const name = p.name.toLowerCase();
    if (name.startsWith(q)) return { p, s: 0 };
    if (name.split(/[\s,]+/).some((w) => w.startsWith(q))) return { p, s: 1 };
    if (name.includes(q)) return { p, s: 2 };
    if (q.split(/\s+/).every((w) => name.includes(w))) return { p, s: 3 };
    return null;
  }).filter((x): x is { p: Place; s: number } => x !== null);
  scored.sort((a, b) => a.s - b.s);
  const results = scored.slice(0, limit).map((x) => x.p);
  // Pad with near matches (same first letters) so the list stays useful while typing.
  for (const p of PLACES) {
    if (results.length >= limit) break;
    if (!results.includes(p) && p.name.toLowerCase().startsWith(q.slice(0, 2))) results.push(p);
  }
  return results;
}

/** Find a known place by name (exact, then loose), so free-typed text like "The Savoy" still resolves. */
export function findPlace(name: string): Place | undefined {
  const n = name.trim().toLowerCase();
  if (!n) return undefined;
  return (
    PLACES.find((p) => p.name.toLowerCase() === n) ??
    PLACES.find((p) => p.name.toLowerCase().startsWith(n) || n.startsWith(p.name.toLowerCase())) ??
    // "The Savoy Hotel, London" → match on the part before the first comma.
    PLACES.find((p) => p.name.split(",")[0].trim().toLowerCase() === n.split(",")[0].trim()) ??
    undefined
  );
}

const ROAD_FACTOR = 1.3; // straight-line → typical road distance in and around London

function haversineMiles(a: Place, b: Place) {
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * Rough driving miles for a sequence of named places, rounded to the nearest 5.
 * Returns null when fewer than two of the places are known.
 */
export function estimateMiles(names: string[]): number | null {
  const pts = names.map(findPlace).filter((p): p is Place => !!p);
  if (pts.length < 2) return null;
  let miles = 0;
  for (let i = 1; i < pts.length; i++) miles += haversineMiles(pts[i - 1], pts[i]) * ROAD_FACTOR;
  return Math.max(5, Math.round(miles / 5) * 5);
}
