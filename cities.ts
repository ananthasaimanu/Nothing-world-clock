export type City = {
  id: string;
  /** short 3-4 letter label used on the widget */
  abbr: string;
  name: string;
  country: string;
  region: "Africa" | "Americas" | "Asia" | "Europe" | "Oceania" | "Middle East";
  tz: string;
  /** rough coordinate, used for the tiny world map dots */
  x: number; // 0..100
  y: number; // 0..100
};

export const CITIES: City[] = [
  { id: "london", abbr: "LDN", name: "London", country: "United Kingdom", region: "Europe", tz: "Europe/London", x: 46.5, y: 27 },
  { id: "paris", abbr: "PAR", name: "Paris", country: "France", region: "Europe", tz: "Europe/Paris", x: 47.5, y: 29 },
  { id: "berlin", abbr: "BER", name: "Berlin", country: "Germany", region: "Europe", tz: "Europe/Berlin", x: 49.5, y: 28.5 },
  { id: "amsterdam", abbr: "AMS", name: "Amsterdam", country: "Netherlands", region: "Europe", tz: "Europe/Amsterdam", x: 47.8, y: 27.6 },
  { id: "madrid", abbr: "MAD", name: "Madrid", country: "Spain", region: "Europe", tz: "Europe/Madrid", x: 44, y: 32 },
  { id: "lisbon", abbr: "LIS", name: "Lisbon", country: "Portugal", region: "Europe", tz: "Europe/Lisbon", x: 43, y: 32.5 },
  { id: "rome", abbr: "ROM", name: "Rome", country: "Italy", region: "Europe", tz: "Europe/Rome", x: 49, y: 32 },
  { id: "zurich", abbr: "ZRH", name: "Zurich", country: "Switzerland", region: "Europe", tz: "Europe/Zurich", x: 48.2, y: 30.5 },
  { id: "stockholm", abbr: "STO", name: "Stockholm", country: "Sweden", region: "Europe", tz: "Europe/Stockholm", x: 52, y: 23.5 },
  { id: "athens", abbr: "ATH", name: "Athens", country: "Greece", region: "Europe", tz: "Europe/Athens", x: 52.5, y: 33 },
  { id: "moscow", abbr: "MSK", name: "Moscow", country: "Russia", region: "Europe", tz: "Europe/Moscow", x: 58, y: 24 },
  { id: "kyiv", abbr: "KBP", name: "Kyiv", country: "Ukraine", region: "Europe", tz: "Europe/Kyiv", x: 54, y: 27 },
  { id: "reykjavik", abbr: "KEF", name: "Reykjavik", country: "Iceland", region: "Europe", tz: "Atlantic/Reykjavik", x: 41, y: 20.5 },
  { id: "dublin", abbr: "DUB", name: "Dublin", country: "Ireland", region: "Europe", tz: "Europe/Dublin", x: 45, y: 26.5 },
  { id: "istanbul", abbr: "IST", name: "Istanbul", country: "Türkiye", region: "Middle East", tz: "Europe/Istanbul", x: 54, y: 31.5 },
  { id: "dubai", abbr: "DXB", name: "Dubai", country: "UAE", region: "Middle East", tz: "Asia/Dubai", x: 60, y: 38 },
  { id: "riyadh", abbr: "RUH", name: "Riyadh", country: "Saudi Arabia", region: "Middle East", tz: "Asia/Riyadh", x: 58.5, y: 38 },
  { id: "telaviv", abbr: "TLV", name: "Tel Aviv", country: "Israel", region: "Middle East", tz: "Asia/Jerusalem", x: 56, y: 35 },
  { id: "tehran", abbr: "THR", name: "Tehran", country: "Iran", region: "Middle East", tz: "Asia/Tehran", x: 60, y: 35 },
  { id: "newyork", abbr: "NYC", name: "New York", country: "United States", region: "Americas", tz: "America/New_York", x: 27, y: 36.5 },
  { id: "toronto", abbr: "YYZ", name: "Toronto", country: "Canada", region: "Americas", tz: "America/Toronto", x: 26.5, y: 33.5 },
  { id: "chicago", abbr: "CHI", name: "Chicago", country: "United States", region: "Americas", tz: "America/Chicago", x: 23.5, y: 35.5 },
  { id: "denver", abbr: "DEN", name: "Denver", country: "United States", region: "Americas", tz: "America/Denver", x: 20.5, y: 36 },
  { id: "phoenix", abbr: "PHX", name: "Phoenix", country: "United States", region: "Americas", tz: "America/Phoenix", x: 19.5, y: 37.5 },
  { id: "losangeles", abbr: "LAX", name: "Los Angeles", country: "United States", region: "Americas", tz: "America/Los_Angeles", x: 17.5, y: 38.5 },
  { id: "vancouver", abbr: "YVR", name: "Vancouver", country: "Canada", region: "Americas", tz: "America/Vancouver", x: 17, y: 31.5 },
  { id: "anchorage", abbr: "ANC", name: "Anchorage", country: "United States", region: "Americas", tz: "America/Anchorage", x: 13, y: 24 },
  { id: "honolulu", abbr: "HNL", name: "Honolulu", country: "United States", region: "Americas", tz: "Pacific/Honolulu", x: 8, y: 42 },
  { id: "mexicocity", abbr: "MEX", name: "Mexico City", country: "Mexico", region: "Americas", tz: "America/Mexico_City", x: 20, y: 42 },
  { id: "havana", abbr: "HAV", name: "Havana", country: "Cuba", region: "Americas", tz: "America/Havana", x: 24, y: 40 },
  { id: "bogota", abbr: "BOG", name: "Bogotá", country: "Colombia", region: "Americas", tz: "America/Bogota", x: 22.5, y: 48 },
  { id: "lima", abbr: "LIM", name: "Lima", country: "Peru", region: "Americas", tz: "America/Lima", x: 23.5, y: 52 },
  { id: "santiago", abbr: "SCL", name: "Santiago", country: "Chile", region: "Americas", tz: "America/Santiago", x: 28, y: 63 },
  { id: "buenosaires", abbr: "BUE", name: "Buenos Aires", country: "Argentina", region: "Americas", tz: "America/Argentina/Buenos_Aires", x: 29.5, y: 65 },
  { id: "saopaulo", abbr: "SAO", name: "São Paulo", country: "Brazil", region: "Americas", tz: "America/Sao_Paulo", x: 33, y: 61 },
  { id: "caracas", abbr: "CCS", name: "Caracas", country: "Venezuela", region: "Americas", tz: "America/Caracas", x: 26, y: 48 },
  { id: "casablanca", abbr: "CAS", name: "Casablanca", country: "Morocco", region: "Africa", tz: "Africa/Casablanca", x: 43, y: 36 },
  { id: "lagos", abbr: "LOS", name: "Lagos", country: "Nigeria", region: "Africa", tz: "Africa/Lagos", x: 46, y: 43 },
  { id: "accra", abbr: "ACC", name: "Accra", country: "Ghana", region: "Africa", tz: "Africa/Accra", x: 44.5, y: 43.5 },
  { id: "cairo", abbr: "CAI", name: "Cairo", country: "Egypt", region: "Africa", tz: "Africa/Cairo", x: 52, y: 36.5 },
  { id: "nairobi", abbr: "NBO", name: "Nairobi", country: "Kenya", region: "Africa", tz: "Africa/Nairobi", x: 55, y: 46 },
  { id: "johannesburg", abbr: "JNB", name: "Johannesburg", country: "South Africa", region: "Africa", tz: "Africa/Johannesburg", x: 54.5, y: 57 },
  { id: "delhi", abbr: "DEL", name: "New Delhi", country: "India", region: "Asia", tz: "Asia/Kolkata", x: 66.5, y: 39 },
  { id: "mumbai", abbr: "BOM", name: "Mumbai", country: "India", region: "Asia", tz: "Asia/Kolkata", x: 65.5, y: 41 },
  { id: "karachi", abbr: "KHI", name: "Karachi", country: "Pakistan", region: "Asia", tz: "Asia/Karachi", x: 63, y: 39.5 },
  { id: "dhaka", abbr: "DAC", name: "Dhaka", country: "Bangladesh", region: "Asia", tz: "Asia/Dhaka", x: 70, y: 40 },
  { id: "kathmandu", abbr: "KTM", name: "Kathmandu", country: "Nepal", region: "Asia", tz: "Asia/Kathmandu", x: 68.5, y: 39 },
  { id: "bangkok", abbr: "BKK", name: "Bangkok", country: "Thailand", region: "Asia", tz: "Asia/Bangkok", x: 73, y: 44 },
  { id: "singapore", abbr: "SIN", name: "Singapore", country: "Singapore", region: "Asia", tz: "Asia/Singapore", x: 75.5, y: 49 },
  { id: "jakarta", abbr: "CGK", name: "Jakarta", country: "Indonesia", region: "Asia", tz: "Asia/Jakarta", x: 75.5, y: 51.5 },
  { id: "hongkong", abbr: "HKG", name: "Hong Kong", country: "Hong Kong", region: "Asia", tz: "Asia/Hong_Kong", x: 78.5, y: 42 },
  { id: "shanghai", abbr: "SHA", name: "Shanghai", country: "China", region: "Asia", tz: "Asia/Shanghai", x: 79.5, y: 38.5 },
  { id: "seoul", abbr: "SEL", name: "Seoul", country: "South Korea", region: "Asia", tz: "Asia/Seoul", x: 82, y: 36.5 },
  { id: "tokyo", abbr: "TYO", name: "Tokyo", country: "Japan", region: "Asia", tz: "Asia/Tokyo", x: 83.5, y: 37.5 },
  { id: "sydney", abbr: "SYD", name: "Sydney", country: "Australia", region: "Oceania", tz: "Australia/Sydney", x: 86, y: 61 },
  { id: "melbourne", abbr: "MEL", name: "Melbourne", country: "Australia", region: "Oceania", tz: "Australia/Melbourne", x: 85.5, y: 63.5 },
  { id: "adelaide", abbr: "ADL", name: "Adelaide", country: "Australia", region: "Oceania", tz: "Australia/Adelaide", x: 84, y: 62 },
  { id: "perth", abbr: "PER", name: "Perth", country: "Australia", region: "Oceania", tz: "Australia/Perth", x: 78, y: 61 },
  { id: "brisbane", abbr: "BNE", name: "Brisbane", country: "Australia", region: "Oceania", tz: "Australia/Brisbane", x: 87, y: 59.5 },
  { id: "auckland", abbr: "AKL", name: "Auckland", country: "New Zealand", region: "Oceania", tz: "Pacific/Auckland", x: 92, y: 68 },
  { id: "wellington", abbr: "WLG", name: "Wellington", country: "New Zealand", region: "Oceania", tz: "Pacific/Auckland", x: 93, y: 69.5 },
  { id: "fiji", abbr: "SUV", name: "Suva", country: "Fiji", region: "Oceania", tz: "Pacific/Fiji", x: 96, y: 63 },
];

export const REGIONS = ["All", "Europe", "Americas", "Asia", "Middle East", "Africa", "Oceania"] as const;

/** Default widget layout: home city first, then the favourites. */
export const DEFAULT_WIDGET = ["london", "newyork", "tokyo", "delhi", "sydney"];
