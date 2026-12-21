import { useMemo } from "react";
import DotText from "./DotText";
import AnalogClock from "./AnalogClock";
import { useMeasure } from "../hooks/useClock";
import { CITIES, type City } from "../data/cities";
import { fmt12, offsetLabel, travelDayLabel, zonedTime } from "../lib/time";
import { cn } from "../utils/cn";

export type Skin = "transparent" | "dark" | "light" | "glass";

export type WidgetConfig = {
  cols: number;
  rows: number;
  style: "matrix" | "clean";
  skin: Skin;
  accent: "red" | "white" | "amber" | "mint" | "violet";
  hour24: boolean;
  showSeconds: boolean;
  showDate: boolean;
  showAbbr: boolean;
  showDelta: boolean;
  analogMain: boolean;
  glyphPulse: boolean;
  cities: string[];
  homeId: string;
};

export const ACCENTS: Record<WidgetConfig["accent"], string> = {
  red: "#E5322D",
  white: "#FFFFFF",
  amber: "#FFB43D",
  mint: "#5FE7C4",
  violet: "#A78BFA",
};

const SKIN: Record<Skin, { box: string; ink: string; dim: string; shadow: boolean }> = {
  transparent: {
    box: "",
    ink: "text-white",
    dim: "text-white/55",
    shadow: true,
  },
  dark: {
    box: "bg-[#0B0B0C]/95 border border-white/12 backdrop-blur-md",
    ink: "text-white",
    dim: "text-white/50",
    shadow: false,
  },
  light: {
    box: "bg-[#F3F3F1]/95 border border-black/10 backdrop-blur-md",
    ink: "text-[#111112]",
    dim: "text-[#111112]/50",
    shadow: false,
  },
  glass: {
    box: "bg-white/12 border border-white/20 backdrop-blur-2xl",
    ink: "text-white",
    dim: "text-white/60",
    shadow: false,
  },
};

const byId = (id: string) => CITIES.find((c) => c.id === id);

type WidgetProps = {
  config: WidgetConfig;
  cell: number;
  now: Date;
  className?: string;
};

export default function WorldClockWidget({ config, cell, now, className }: WidgetProps) {
  const skin = SKIN[config.skin];
  const accent = ACCENTS[config.accent];
  const inkColor = config.skin === "light" ? "#111112" : "#FFFFFF";
  const dimColor = config.skin === "light" ? "rgba(17,17,18,0.5)" : "rgba(255,255,255,0.5)";

  const w = config.cols * cell + (config.cols - 1) * 6;
  const h = config.rows * cell + (config.rows - 1) * 6;
  const pad = Math.max(9, Math.round(cell * 0.15));

  const cities = useMemo(
    () => config.cities.map(byId).filter(Boolean) as City[],
    [config.cities],
  );
  const home = byId(config.homeId) ?? cities[0] ?? CITIES[0];

  const { setRef, width, height } = useMeasure<HTMLDivElement>();
  const variant: "compact" | "compactAnalog" | "wide" | "full" = config.analogMain
    ? config.rows >= 4
      ? "full"
      : config.cols >= 4
        ? "wide"
        : "compactAnalog"
    : config.rows >= 4
      ? "full"
      : config.cols >= 4
        ? "wide"
        : "compact";

  const zones = useMemo(() => {
    if (!cities.length) return [];
    const refOffset = zonedTime(now, home.tz).offsetMin;
    return cities.map((city) => ({ city, t: zonedTime(now, city.tz, refOffset) }));
  }, [cities, now, home.tz]);

  const homeZone = zones.find((z) => z.city.id === home.id) ?? {
    city: home,
    t: zonedTime(now, home.tz),
  };
  const list = zones.filter((z) => z.city.id !== home.id);

  const digital = (t: { h: number; m: number }, pitch: number) => {
    const { hour } = fmt12(t.h);
    const hh = config.hour24 ? String(t.h).padStart(2, "0") : String(hour);
    const mm = String(t.m).padStart(2, "0");
    if (config.style === "clean") {
      return (
        <span
          className={cn("font-mono tabular-nums leading-none tracking-[-0.03em]", skin.ink)}
          style={{ fontSize: Math.max(9, pitch * 6.6) }}
        >
          {hh}:{mm}
        </span>
      );
    }
    return <DotText text={`${hh}:${mm}`} pitch={pitch} className={skin.ink} radius={0.31} />;
  };

  const suffix = (t: { h: number }) => (t.h < 12 ? "AM" : "PM");

  /* ---------------- measured geometry ---------------- */
  const availW = Math.max(width - 0, 40);
  const availH = Math.max(height - 0, 40);
  // "HH:MM" typesets as 14 dot-columns wide and 7 dot-rows tall
  const bigPitch = Math.max(
    2,
    Math.min(availW / (config.hour24 ? 14.2 : 16.4), (availH - 34) / 7),
  );

  const labelCls = "font-mono uppercase tracking-[0.18em] leading-none";

  const dateLine = (
    <div className={cn("flex items-center gap-2 font-mono", skin.dim)}>
      <span className={labelCls} style={{ fontSize: Math.max(7, cell * 0.115) }}>
        {homeZone.t.dayName.slice(0, 3)} {homeZone.t.monthDay}
      </span>
      <span className="h-[1px] flex-1" style={{ background: dimColor }} />
      {config.showSeconds && (
        <span className={labelCls} style={{ color: accent, fontSize: Math.max(7, cell * 0.115) }}>
          +{String(homeZone.t.s).padStart(2, "0")}S
        </span>
      )}
    </div>
  );

  const cityRow = (
    z: { city: City; t: ReturnType<typeof zonedTime> },
    rowH: number,
    pitch: number,
  ) => {
    const nameSize = Math.max(7, Math.min(rowH * 0.19, 11));
    return (
      <div key={z.city.id} className="flex items-center gap-2" style={{ height: rowH }}>
        {config.showAbbr ? (
          <span
            className="font-mono uppercase leading-none rounded-[3px] border px-1 py-[3px]"
            style={{
              fontSize: Math.max(6, nameSize - 1.5),
              borderColor: dimColor,
              color: z.t.isNight ? dimColor : inkColor,
            }}
          >
            {z.city.abbr}
          </span>
        ) : (
          <span
            className="block rounded-full"
            style={{
              width: nameSize * 0.42,
              height: nameSize * 0.42,
              background: z.t.isNight ? dimColor : accent,
            }}
          />
        )}
        <div className="min-w-0 flex-1">
          <div
            className={cn("font-mono uppercase truncate leading-none", skin.ink)}
            style={{ fontSize: nameSize, letterSpacing: "0.06em" }}
          >
            {z.city.name}
          </div>
          {config.showDate && (
            <div className={cn("font-mono leading-none mt-[3px]", skin.dim)} style={{ fontSize: nameSize - 2 }}>
              {z.t.dayName.slice(0, 3)} {z.t.monthDay}
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-[3px]">
          <div className="flex items-center gap-1.5">
            {digital(z.t, pitch)}
            {!config.hour24 && (
              <span className={cn("font-mono leading-none", skin.dim)} style={{ fontSize: nameSize - 1 }}>
                {suffix(z.t)}
              </span>
            )}
          </div>
          {config.showDelta && (
            <div className={cn("font-mono uppercase leading-none", skin.dim)} style={{ fontSize: Math.max(6, nameSize - 2.5) }}>
              {offsetLabel(z.t.deltaMin)}
            </div>
          )}
        </div>
      </div>
    );
  };

  const listPitch = Math.max(2.1, Math.min(3.8, cell * 0.045));

  /* ---------------- variants ---------------- */
  const compact = (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center gap-2">
        {config.showAbbr && (
          <span className={cn(labelCls, skin.dim)} style={{ fontSize: Math.max(7, cell * 0.115) }}>
            {home.abbr}
          </span>
        )}
        <span className={cn(labelCls, skin.ink)} style={{ fontSize: Math.max(7.5, cell * 0.125) }}>
          {home.name}
        </span>
        <span className="h-[1px] flex-1" style={{ background: dimColor }} />
        <span
          className="block rounded-full shrink-0"
          style={{ width: 6, height: 6, background: homeZone.t.isNight ? dimColor : accent }}
        />
      </div>
      <div className="flex items-end justify-center">
        {digital(homeZone.t, bigPitch)}
        {!config.hour24 && (
          <span className={cn(labelCls, skin.dim)} style={{ fontSize: Math.max(8, bigPitch * 0.9) }}>
            {suffix(homeZone.t)}
          </span>
        )}
      </div>
      <div className="space-y-1.5">
        {config.showSeconds && config.style === "matrix" && (
          <div className="flex justify-center" style={{ color: accent }}>
            <DotText
              text={`:${String(homeZone.t.s).padStart(2, "0")}`}
              pitch={bigPitch * 0.42}
              className=""
            />
          </div>
        )}
        {config.showDate && dateLine}
      </div>
    </div>
  );

  const wide = (
    <div className="flex h-full gap-3">
      <div className="flex w-[44%] flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <span className={cn(labelCls, skin.ink)} style={{ fontSize: Math.max(7, cell * 0.115) }}>
            {home.name}
          </span>
          <span className="h-[1px] flex-1" style={{ background: dimColor }} />
          <span
            className="block rounded-full shrink-0"
            style={{ width: 5, height: 5, background: homeZone.t.isNight ? dimColor : accent }}
          />
        </div>
        {config.analogMain ? (
          <div className="flex flex-col items-center">
            <AnalogClock
              h={homeZone.t.h}
              m={homeZone.t.m}
              s={homeZone.t.s}
              size={Math.min(availW * 0.4, availH * 0.6, cell * 1.5)}
              accent={accent}
              ink={inkColor}
              dim={dimColor}
              isNight={homeZone.t.isNight}
              showSeconds={config.showSeconds}
            />
            <div className={cn("font-mono uppercase tracking-[0.16em] leading-none mt-1", skin.dim)} style={{ fontSize: Math.max(6.5, cell * 0.105) }}>
              {homeZone.t.dayName.slice(0, 3)} {homeZone.t.monthDay}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-end">
              {digital(
                homeZone.t,
                Math.max(
                  2,
                  Math.min(
                    (availW * (config.hour24 ? 0.42 : 0.36)) / 14.2,
                    (availH - 22) / 7,
                  ),
                ),
              )}
              {!config.hour24 && (
                <span className={cn(labelCls, skin.dim)} style={{ fontSize: Math.max(7, cell * 0.105) }}>
                  {suffix(homeZone.t)}
                </span>
              )}
            </div>
            {config.showDate && (
              <div className={cn("font-mono uppercase tracking-[0.16em] leading-none", skin.dim)} style={{ fontSize: Math.max(6.5, cell * 0.105) }}>
                {homeZone.t.dayName.slice(0, 3)} {homeZone.t.monthDay}
              </div>
            )}
          </>
        )}
      </div>
      <div className="h-full w-[1px]" style={{ background: dimColor, opacity: 0.5 }} />
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        {list.slice(0, config.rows === 2 ? 2 : 3).map((z) =>
          cityRow(z, (availH - 6) / (config.rows === 2 ? 2 : 3), listPitch),
        )}
      </div>
    </div>
  );

  const analogFit = Math.max(
    44,
    Math.min(availW * 0.62, availH - 56, cell * 2.1),
  );
  const compactAnalog = (
    <div className="flex h-full flex-col items-center justify-between">
      <div className="flex w-full items-center gap-2">
        {config.showAbbr && (
          <span className={cn(labelCls, skin.dim)} style={{ fontSize: Math.max(7, cell * 0.11) }}>
            {home.abbr}
          </span>
        )}
        <span className={cn(labelCls, skin.ink)} style={{ fontSize: Math.max(7.5, cell * 0.12) }}>
          {home.name}
        </span>
        <span className="h-[1px] flex-1" style={{ background: dimColor }} />
        <span
          className="block rounded-full shrink-0"
          style={{ width: 6, height: 6, background: homeZone.t.isNight ? dimColor : accent }}
        />
      </div>
      <AnalogClock
        h={homeZone.t.h}
        m={homeZone.t.m}
        s={homeZone.t.s}
        size={analogFit}
        accent={accent}
        ink={inkColor}
        dim={dimColor}
        isNight={homeZone.t.isNight}
        showSeconds={config.showSeconds}
      />
      <div className="flex w-full items-end justify-between">
        <div className="flex items-end gap-1.5">
          {digital(homeZone.t, Math.max(1.8, analogFit / 15))}
          {!config.hour24 && (
            <span className={cn(labelCls, skin.dim)} style={{ fontSize: Math.max(6.5, cell * 0.1) }}>
              {suffix(homeZone.t)}
            </span>
          )}
        </div>
        {config.showDate && (
          <span className={cn(labelCls, skin.dim)} style={{ fontSize: Math.max(6.5, cell * 0.1) }}>
            {homeZone.t.dayName.slice(0, 3)} {homeZone.t.monthDay}
          </span>
        )}
      </div>
    </div>
  );

  const analogSize = Math.min(availH * 0.66, availW * 0.42, cell * 1.7);
  const full = (
    <div className="flex h-full gap-3">
      <div className="flex flex-col items-center justify-center" style={{ width: analogSize + 10 }}>
        <AnalogClock
          h={homeZone.t.h}
          m={homeZone.t.m}
          s={homeZone.t.s}
          size={analogSize}
          accent={accent}
          ink={inkColor}
          dim={dimColor}
          isNight={homeZone.t.isNight}
          showSeconds={config.showSeconds}
        />
        <div className="mt-2 flex items-center gap-1.5">
          {digital(homeZone.t, Math.max(1.8, analogSize / 15))}
          {!config.hour24 && (
            <span className={cn(labelCls, skin.dim)} style={{ fontSize: Math.max(6.5, cell * 0.1) }}>
              {suffix(homeZone.t)}
            </span>
          )}
        </div>
        <div className={cn("font-mono uppercase tracking-[0.16em] leading-none mt-1.5", skin.dim)} style={{ fontSize: Math.max(6, cell * 0.1) }}>
          {home.name}
        </div>
      </div>
      <div className="h-full w-[1px]" style={{ background: dimColor, opacity: 0.5 }} />
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        {list.slice(0, 4).map((z) =>
          cityRow(z, (availH - 8) / Math.max(1, Math.min(list.length, 4)), listPitch),
        )}
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[26px] p-0 select-none",
        skin.box,
        className,
      )}
      style={{
        width: w,
        height: h,
        borderRadius: Math.min(30, cell * 0.34),
        textShadow: skin.shadow ? "0 1px 6px rgba(0,0,0,0.6)" : undefined,
      }}
    >
      {/* nothing-style corner tick */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: Math.round(pad * 0.7),
          right: Math.round(pad * 0.7),
          width: Math.max(8, cell * 0.13),
          height: 1.5,
          background: config.glyphPulse ? accent : dimColor,
          opacity: config.glyphPulse ? 0.95 : 0.35,
          borderRadius: 2,
        }}
      />
      <div
        ref={setRef}
        className="h-full w-full overflow-hidden"
        style={{ padding: pad }}
      >
        {variant === "compact"
          ? compact
          : variant === "compactAnalog"
            ? compactAnalog
            : variant === "wide"
              ? wide
              : full}
      </div>
    </div>
  );
}

export function travelLabel(deltaMin: number) {
  return travelDayLabel(deltaMin);
}
