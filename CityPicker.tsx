import { useMemo, useState } from "react";
import { CITIES, REGIONS, type City } from "../data/cities";
import { offsetLabel, zonedTime } from "../lib/time";
import { cn } from "../utils/cn";

type Props = {
  selected: string[];
  homeId: string;
  now: Date;
  hour24: boolean;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onSetHome: (id: string) => void;
  onMove: (id: string, dir: -1 | 1) => void;
};

export default function CityPicker({
  selected,
  homeId,
  now,
  hour24,
  onAdd,
  onRemove,
  onSetHome,
  onMove,
}: Props) {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");

  const refOffset = useMemo(() => zonedTime(now, "Europe/London").offsetMin, [now]);

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return CITIES.filter((c) => {
      if (region !== "All" && c.region !== region) return false;
      if (!term) return true;
      return (
        c.name.toLowerCase().includes(term) ||
        c.country.toLowerCase().includes(term) ||
        c.abbr.toLowerCase().includes(term) ||
        c.tz.toLowerCase().includes(term)
      );
    }).map((c) => ({ city: c, t: zonedTime(now, c.tz, refOffset) }));
  }, [q, region, now, refOffset]);

  const selectedCities = selected
    .map((id) => CITIES.find((c) => c.id === id))
    .filter(Boolean) as City[];

  const timeLabel = (h: number, m: number) =>
    hour24
      ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
      : `${((h % 12) || 12)}:${String(m).padStart(2, "0")}${h < 12 ? "a" : "p"}`;

  return (
    <div className="space-y-4">
      {/* selected, ordered */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/35">
            Widget order — first is the hero clock
          </span>
          <span className="font-mono text-[9.5px] tracking-[0.2em] text-white/35">
            {selected.length}/6
          </span>
        </div>
        {selectedCities.length === 0 && (
          <div className="rounded-md border border-dashed border-white/15 px-3 py-4 font-mono text-[10.5px] tracking-wide text-white/35">
            No cities yet — add a few below.
          </div>
        )}
        {selectedCities.map((c, i) => (
          <div
            key={c.id}
            className={cn(
              "flex items-center gap-2 rounded-md border px-2.5 py-2 transition-colors",
              c.id === homeId
                ? "border-[#E5322D]/60 bg-[#E5322D]/8"
                : "border-white/10 bg-white/[0.03]",
            )}
          >
            <span className="font-mono text-[10px] tabular-nums text-white/30">
              {String(i + 1).padStart(2, "0")}
            </span>
            <button
              onClick={() => onSetHome(c.id)}
              title="Set as hero clock"
              className={cn(
                "flex h-5 w-9 items-center justify-center rounded-[3px] border font-mono text-[9px] tracking-widest transition",
                c.id === homeId
                  ? "border-[#E5322D] bg-[#E5322D] text-white"
                  : "border-white/20 text-white/50 hover:border-white/60 hover:text-white",
              )}
            >
              {c.abbr}
            </button>
            <span className="min-w-0 flex-1 truncate font-mono text-[11px] tracking-wide text-white/85">
              {c.name}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onMove(c.id, -1)}
                disabled={i === 0}
                className="h-5 w-5 rounded border border-white/15 font-mono text-[10px] leading-none text-white/50 transition hover:border-white hover:text-white disabled:opacity-20"
              >
                ↑
              </button>
              <button
                onClick={() => onMove(c.id, 1)}
                disabled={i === selectedCities.length - 1}
                className="h-5 w-5 rounded border border-white/15 font-mono text-[10px] leading-none text-white/50 transition hover:border-white hover:text-white disabled:opacity-20"
              >
                ↓
              </button>
              <button
                onClick={() => onRemove(c.id)}
                className="ml-0.5 h-5 w-5 rounded border border-white/15 font-mono text-[10px] leading-none text-white/50 transition hover:border-[#E5322D] hover:text-[#E5322D]"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* search + filters */}
      <div className="flex items-center gap-2 rounded-md border border-white/15 px-3 py-2 focus-within:border-white/50">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white/40" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="6" />
          <path d="m16 16 4 4" strokeLinecap="round" />
        </svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="SEARCH CITY, COUNTRY OR TIMEZONE"
          className="w-full bg-transparent font-mono text-[11px] tracking-[0.14em] text-white placeholder:text-white/25 focus:outline-none"
        />
        {q && (
          <button onClick={() => setQ("")} className="font-mono text-[10px] text-white/40 hover:text-white">
            CLR
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {REGIONS.map((r) => (
          <button
            key={r}
            onClick={() => setRegion(r)}
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] transition",
              region === r
                ? "border-white bg-white text-black"
                : "border-white/15 text-white/50 hover:border-white/40 hover:text-white",
            )}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="scroll-thin max-h-[330px] space-y-1 overflow-y-auto pr-1">
        {rows.map(({ city, t }) => {
          const isSel = selected.includes(city.id);
          const isHome = city.id === homeId;
          return (
            <div
              key={city.id}
              className="group flex items-center gap-3 rounded-md border border-transparent px-2.5 py-2 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
            >
              <span
                className={cn("h-1.5 w-1.5 rounded-full", t.isNight ? "bg-white/25" : "bg-[#FFB43D]")}
                title={t.isNight ? "Night" : "Daytime"}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="truncate font-mono text-[11px] tracking-wide text-white/90">
                    {city.name}
                  </span>
                  <span className="font-mono text-[9px] tracking-widest text-white/25">
                    {city.tz.split("/").pop()?.replace("_", " ").toUpperCase()}
                  </span>
                </div>
                <div className="font-mono text-[9px] tracking-wide text-white/30">
                  {city.country} · {offsetLabel(t.deltaMin)}
                </div>
              </div>
              <span
                className={cn(
                  "font-mono text-[13px] tabular-nums tracking-tight",
                  isHome ? "text-[#E5322D]" : "text-white/70",
                )}
              >
                {timeLabel(t.h, t.m)}
              </span>
              <button
                onClick={() => (isSel ? onRemove(city.id) : onAdd(city.id))}
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-[12px] leading-none transition",
                  isSel
                    ? "border-white/25 bg-white/10 text-white/70 hover:border-[#E5322D] hover:text-[#E5322D]"
                    : "border-white/20 text-white/60 hover:border-white hover:bg-white hover:text-black",
                )}
                title={isSel ? "Remove from widget" : "Add to widget"}
              >
                {isSel ? "−" : "+"}
              </button>
            </div>
          );
        })}
        {rows.length === 0 && (
          <div className="px-2 py-6 font-mono text-[10.5px] tracking-wide text-white/35">
            No match. Try “Tokyo”, “Japan” or “GMT+9”.
          </div>
        )}
      </div>
    </div>
  );
}
