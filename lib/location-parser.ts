export interface ParsedLocation {
    area?: string;
    city?: string;
    pincode?: string;
    raw?: string;
}

const KNOWN_CITIES = [
    "chennai",
    "bengaluru",
    "bangalore",
    "mumbai",
    "delhi",
    "hyderabad",
    "pune",
    "kolkata",
];

export function extractLocationHint(text: string): ParsedLocation | null {
    const cleaned = text.trim();
    if (!cleaned) return null;

    const pinMatch = cleaned.match(/\b([1-9][0-9]{5})\b/);
    const cityMatch = KNOWN_CITIES.find((c) =>
        new RegExp(`\\b${c}\\b`, "i").test(cleaned)
    );
    const areaMatch = cleaned.match(
        /\b(?:in|at|near|from)\s+([a-zA-Z0-9\s-]{3,35}?)(?=,|\s+(?:and|looking|want|buy|need|for)\b|$)/i
    );

    const area = areaMatch?.[1]?.trim();
    const city = cityMatch
        ? cityMatch.charAt(0).toUpperCase() + cityMatch.slice(1)
        : undefined;
    const pincode = pinMatch?.[1];

    if (!area && !city && !pincode) return null;
    return { area, city, pincode, raw: [area, city, pincode].filter(Boolean).join(", ") };
}