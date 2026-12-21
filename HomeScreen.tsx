import { useCallback, useRef, useState } from "react";
import WorldClockWidget, { type WidgetConfig } from "./WorldClockWidget";
import { AppTile, Dock, Frame, GlyphLights, SearchPill, StatusBar, Wallpaper } from "./PhoneChrome";
import DotText from "./DotText";
import { zonedTime } from "../lib/time";
import { CITIES } from "../data/cities";
import { cn } from "../utils/cn";

export const COLS = 4;
export const ROWS = 6;
export const CELL = 72;
const GUTTER = 6;

type Props = {
  config: WidgetConfig;
  now: Date;
  wallpaper: "dark" | "light";
  glyph: boolean;
  onResize: (cols: number, rows: number) => void;
};

export default function HomeScreen({ config, now, wallpaper, glyph, onResize }: Props) {
  const dark = wallpaper === "dark";
  const homeTz = CITIES.find((c) => c.id === config.homeId)?.tz ?? "Europe/London";
  const homeCity = CITIES.find((c) => c.id === config.homeId);
  const t = zonedTime(now, homeTz);
  const statusTime = `${String(t.h).padStart(2, "0")}:${String(t.m).padStart(2, "0")}`;

  const [resizing, setResizing] = useState(false);
  const startRef = useRef<{ x: number; y: number; cols: number; rows: number } | null>(null);

  const beginResize = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      startRef.current = { x: e.clientX, y: e.clientY, cols: config.cols, rows: config.rows };
      setResizing(true);
    },
    [config.cols, config.rows],
  );

  const moveResize = useCallback(
    (e: React.PointerEvent) => {
      const s = startRef.current;
      if (!s) return;
      const step = CELL + GUTTER;
      const cols = Math.min(COLS, Math.max(2, Math.round(s.cols + (e.clientX - s.x) / step)));
      const rows = Math.min(ROWS, Math.max(2, Math.round(s.rows + (e.clientY - s.y) / step)));
      if (cols !== config.cols || rows !== config.rows) onResize(cols, rows);
    },
    [config.cols, config.rows, onResize],
  );

  const endResize = useCallback(() => {
    startRef.current = null;
    setResizing(false);
  }, []);

  const filler = Math.max(0, COLS * ROWS - config.cols * config.rows);

  return (
    <Frame>
      <Wallpaper variant={wallpaper} />
      <GlyphLights active={glyph} />

      <div className="absolute left-1/2 top-[15px] z-30 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15">
        <div className="absolute inset-[2px] rounded-full bg-[#0f0f16]" />
      </div>

      <div className="relative z-20 flex h-full flex-col justify-between px-3 pb-2.5 pt-[27px]">
        <StatusBar time={statusTime} dark={dark} />

        <div className={cn("flex items-center gap-3 px-1.5", dark ? "text-white" : "text-black")}>
          <DotText text={t.dayName.slice(0, 3)} pitch={2.2} className={dark ? "text-white/65" : "text-black/55"} />
          <div className={cn("flex flex-col font-mono text-[8.5px] leading-[1.35] tracking-[0.16em]", dark ? "text-white/45" : "text-black/45")}>
            <span>{t.monthDay.toUpperCase()}</span>
            <span className={dark ? "text-white/30" : "text-black/35"}>
              {(homeCity?.name ?? "LONDON").toUpperCase()} · {t.isNight ? "NIGHT" : "DAY"}
            </span>
          </div>
        </div>

        <div
          className="relative grid"
          style={{
            gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`,
            gridTemplateRows: `repeat(${ROWS}, ${CELL}px)`,
            gap: GUTTER,
          }}
        >
          <div
            className="relative"
            style={{
              gridColumn: `span ${config.cols}`,
              gridRow: `span ${config.rows}`,
              width: config.cols * CELL + (config.cols - 1) * GUTTER,
              height: config.rows * CELL + (config.rows - 1) * GUTTER,
            }}
          >
            <WorldClockWidget config={config} cell={CELL} now={now} />
            {resizing && (
              <div className="pointer-events-none absolute -inset-1 rounded-[34px] border border-dashed border-white/70">
                <span className="absolute left-1/2 -top-6 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-black">
                  {config.cols} × {config.rows} — DRAG THE DOT
                </span>
              </div>
            )}
            <button
              aria-label="Resize widget"
              onPointerDown={beginResize}
              onPointerMove={moveResize}
              onPointerUp={endResize}
              onPointerCancel={endResize}
              className="absolute -bottom-3 -right-3 z-40 flex h-9 w-9 cursor-nwse-resize touch-none items-center justify-center"
            >
              <span
                className={cn(
                  "block h-4 w-4 rounded-full border-2 transition-transform",
                  resizing ? "scale-125 border-white bg-white/40" : "border-white/70 bg-black/40",
                )}
              />
            </button>
          </div>
          {Array.from({ length: filler }).map((_, i) => (
            <AppTile key={i} index={i} dark={dark} />
          ))}
        </div>

        <SearchPill dark={dark} hint="Search" />

        <div className="px-0.5">
          <Dock dark={dark} />
          <div className="mt-2 flex justify-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-1 w-1 rounded-full",
                  i === 0
                    ? dark
                      ? "bg-white"
                      : "bg-black"
                    : dark
                      ? "bg-white/30"
                      : "bg-black/25",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}
