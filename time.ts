export type ZoneTime = {
  h: number; // 0-23
  m: number;
  s: number;
  ms: number;
  offsetMin: number; // offset from UTC, minutes
  abbrDate: string; // "Mon, 12 May"
  dayName: string; // "Monday"
  monthDay: string; // "12 May"
  dateNum: number;
  weekday: number; // 0 = Sunday
  isNight: boolean;
  /** minutes from the reference zone */
  deltaMin: number;
};

const offsetCache = new Map<string, number>();

function partsOf(date: Date, timeZone: string) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
  });
  const out: Record<string, string> = {};
  for (const p of dtf.formatToParts(date)) {
    if (p.type !== "literal") out[p.type] = p.value;
  }
  return out;
}

function offsetMinutes(date: Date, timeZone: string) {
  const bucket = Math.floor(date.getTime() / 600_000);
  const key = `${timeZone}|${bucket}`;
  const hit = offsetCache.get(key);
  if (hit !== undefined) return hit;
  const p = partsOf(date, timeZone);
  const asUTC = Date.UTC(
    Number(p.year),
    Number(p.month) - 1,
    Number(p.day),
    Number(p.hour),
    Number(p.minute),
    Number(p.second),
  );
  const off = (asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60_000;
  if (offsetCache.size > 400) offsetCache.clear();
  offsetCache.set(key, off);
  return off;
}

function dayNight(h: number) {
  // crude but believable: 06:00–18:30 is daylight
  return h < 6 || h >= 18.5;
}

export function zonedTime(date: Date, timeZone: string, referenceOffset = 0): ZoneTime {
  const offsetMin = offsetMinutes(date, timeZone);
  const shifted = new Date(date.getTime() + offsetMin * 60_000);
  const h = shifted.getUTCHours();
  const wdNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const moNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return {
    h,
    m: shifted.getUTCMinutes(),
    s: shifted.getUTCSeconds(),
    ms: shifted.getUTCMilliseconds(),
    offsetMin,
    dayName: wdNames[shifted.getUTCDay()],
    monthDay: `${shifted.getUTCDate()} ${moNames[shifted.getUTCMonth()]}`,
    abbrDate: `${moNames[shifted.getUTCMonth()]} ${shifted.getUTCDate()}`,
    dateNum: shifted.getUTCDate(),
    weekday: shifted.getUTCDay(),
    isNight: dayNight(h + shifted.getUTCMinutes() / 60),
    deltaMin: offsetMin - referenceOffset,
  };
}

export function pad(n: number, len = 2) {
  return String(Math.abs(Math.floor(n))).padStart(len, "0");
}

export function fmt12(h: number) {
  const suffix = h < 12 ? "AM" : "PM";
  const base = h % 12 === 0 ? 12 : h % 12;
  return { hour: base, suffix };
}

export function offsetLabel(deltaMin: number) {
  if (deltaMin === 0) return "SAME TIME";
  const sign = deltaMin > 0 ? "+" : "-";
  const abs = Math.abs(deltaMin);
  const hh = Math.floor(abs / 60);
  const mm = abs % 60;
  const core = mm === 0 ? `${hh}H` : `${hh}:${pad(mm)}`;
  const tail = Math.abs(deltaMin) === 30 ? "" : "";
  return `${sign}${core}${tail}`;
}

export function travelDayLabel(deltaMin: number) {
  if (deltaMin === 0) return "TODAY";
  return deltaMin > 0 ? "TOMORROW" : "YESTERDAY";
}
