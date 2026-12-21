import { useMemo, useState } from "react";
import HomeScreen, { COLS, ROWS } from "./components/HomeScreen";
import CityPicker from "./components/CityPicker";
import DotText from "./components/DotText";
import { Segmented, Section, Stepper, Switch, Swatch } from "./components/ui";
import { useFitScale } from "./hooks/useFitScale";
import { useNow } from "./hooks/useClock";
import { ACCENTS, type Skin, type WidgetConfig } from "./components/WorldClockWidget";
import { CITIES } from "./data/cities";
import { offsetLabel, zonedTime } from "./lib/time";
import { cn } from "./utils/cn";

const DEFAULT_CONFIG: WidgetConfig = {
  cols: 4,
  rows: 2,
  style: "matrix",
  skin: "dark",
  accent: "red",
  hour24: true,
  showSeconds: true,
  showDate: true,
  showAbbr: true,
  showDelta: true,
  analogMain: false,
  glyphPulse: true,
  cities: ["london", "newyork", "tokyo", "delhi", "sydney"],
  homeId: "london",
};

type Preset = { name: string; note: string; config: Partial<WidgetConfig> };

const PRESETS: Preset[] = [
  {
    name: "Nothing",
    note: "4×2 · matrix",
    config: { cols: 4, rows: 2, style: "matrix", skin: "dark", accent: "red", analogMain: false },
  },
  {
    name: "Traveller",
    note: "4×4 · analog",
    config: {
      cols: 4,
      rows: 4,
      style: "matrix",
      skin: "glass",
      accent: "white",
      analogMain: true,
      showDelta: true,
      showDate: true,
    },
  },
  {
    name: "Ghost",
    note: "2×2 · transparent",
    config: {
      cols: 2,
      rows: 2,
      style: "matrix",
      skin: "transparent",
      accent: "red",
      showDelta: false,
      showAbbr: false,
      showSeconds: false,
      analogMain: false,
    },
  },
  {
    name: "Night",
    note: "2×2 · light",
    config: {
      cols: 2,
      rows: 2,
      style: "matrix",
      skin: "light",
      accent: "amber",
      hour24: false,
      showSeconds: false,
      analogMain: false,
    },
  },
];

const STEPS: { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Open the widget tray",
    body: "Long-press an empty area of the Nothing OS home screen and tap WIDGETS in the pop-up menu.",
  },
  {
    n: "02",
    title: "Find the clock widget",
    body: "Scroll to CLOCK, then swipe through the previews — every size you configure here appears in that tray.",
  },
  {
    n: "03",
    title: "Drop it on the grid",
    body: "Press and hold the preview, drag it onto a free 4×2 area, then lift your finger to place it.",
  },
  {
    n: "04",
    title: "Resize + set cities",
    body: "Long-press the placed widget → RESIZE, drag the corner dot. Tap it once to open the Clock app and reorder cities.",
  },
];

export default function App() {
  const [config, setConfig] = useState<WidgetConfig>(DEFAULT_CONFIG);
  const [wallpaper, setWallpaper] = useState<"dark" | "light">("dark");
  const [glyph, setGlyph] = useState(true);
  const [travel, setTravel] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [preset, setPreset] = useState("Nothing");

  const raw = useNow(1000);
  const now = useMemo(() => new Date(raw.getTime() + travel * 3_600_000), [raw, travel]);
  const { setRef, scale } = useFitScale(372, 1);

  const patch = (p: Partial<WidgetConfig>) => {
    setConfig((c) => ({ ...c, ...p }));
    setPreset("");
  };

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  const addCity = (id: string) => {
    if (config.cities.includes(id)) return;
    if (config.cities.length >= 6) return flash("Widget limit — 6 cities max");
    const next = [...config.cities, id];
    setConfig((c) => ({ ...c, cities: next, homeId: c.cities.length === 0 ? id : c.homeId }));
    setPreset("");
  };

  const removeCity = (id: string) => {
    setConfig((c) => {
      const cities = c.cities.filter((x) => x !== id);
      return {
        ...c,
        cities,
        homeId: c.homeId === id ? (cities[0] ?? "") : c.homeId,
      };
    });
    setPreset("");
  };

  const moveCity = (id: string, dir: -1 | 1) => {
    setConfig((c) => {
      const i = c.cities.indexOf(id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= c.cities.length) return c;
      const cities = [...c.cities];
      [cities[i], cities[j]] = [cities[j], cities[i]];
      return { ...c, cities };
    });
    setPreset("");
  };

  const setHome = (id: string) => {
    setConfig((c) => ({ ...c, homeId: id }));
    setPreset("");
  };

  const utcClock = useMemo(() => {
    const z = zonedTime(now, "UTC");
    return `${String(z.h).padStart(2, "0")}:${String(z.m).padStart(2, "0")}:${String(z.s).padStart(2, "0")}`;
  }, [now]);

  const heroTz = CITIES.find((c) => c.id === config.homeId)?.tz ?? "UTC";
  const hero = zonedTime(now, heroTz);
  const zoneRows = config.cities
    .map((id) => CITIES.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => ({ c: c!, t: zonedTime(now, c!.tz) }));

  const copyConfig = () => {
    const json = JSON.stringify(config, null, 2);
    navigator.clipboard?.writeText(json).then(
      () => flash("Widget spec copied as JSON"),
      () => flash("Clipboard blocked — copy manually"),
    );
  };

  const phoneHeight = 762;

  return (
    <div className="dot-grid min-h-screen bg-[#08080A]">
      {/* ---------- header ---------- */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08080A]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-3.5">
          <div className="flex items-center gap-4">
            <DotText text="WORLD" pitch={3} className="text-white" />
            <span className="hidden h-4 w-[1px] bg-white/20 sm:block" />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-white/45 sm:block">
              CLOCK WIDGET · NOTHING OS EDITION
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/45 md:flex">
              UTC
              <span className="tabular-nums text-white">{utcClock}</span>
              <span className="marquee-dot h-1.5 w-1.5 rounded-full bg-[#E5322D]" />
            </span>
            <button
              onClick={copyConfig}
              className="rounded-md border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 transition hover:border-white hover:bg-white hover:text-black"
            >
              Copy spec
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-6 pb-20 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        {/* ---------- left: phone ---------- */}
        <div className="flex flex-col items-center">
          <div className="mb-6 flex w-full max-w-[420px] items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5322D]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                Live preview · Home screen
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {(["dark", "light"] as const).map((w) => (
                <button
                  key={w}
                  onClick={() => setWallpaper(w)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] transition",
                    wallpaper === w
                      ? "border-white bg-white text-black"
                      : "border-white/15 text-white/45 hover:border-white/40 hover:text-white",
                  )}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          <div ref={setRef} className="w-full max-w-[420px]">
            <div
              style={{ height: phoneHeight * scale }}
              className="relative w-full"
            >
              <div
                className="absolute left-1/2 top-0 -translate-x-1/2"
                style={{ transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
              >
                <div className="fade-in">
                  <HomeScreen
                    config={config}
                    now={now}
                    wallpaper={wallpaper}
                    glyph={glyph}
                    onResize={(cols, rows) => {
                      setConfig((c) => ({ ...c, cols, rows }));
                      setPreset("");
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-[420px] text-center font-mono text-[10px] leading-relaxed tracking-wide text-white/35">
            Grab the dot at the widget's bottom-right corner and drag — the launcher grid re-flows
            around it, exactly like Android resize handles.
          </p>

          {/* live city strip */}
          <div className="mt-8 w-full max-w-[420px] rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                Now on the widget
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#E5322D]">
                {offsetLabel(hero.offsetMin)} · HERO
              </span>
            </div>
            <div className="space-y-2">
              {zoneRows.map(({ c, t }) => (
                <div key={c.id} className="flex items-center gap-3">
                  <span className={cn("h-1.5 w-1.5 rounded-full", t.isNight ? "bg-white/25" : "bg-[#FFB43D]")} />
                  <span className="flex-1 font-mono text-[11px] tracking-wide text-white/70">{c.name}</span>
                  <span className="font-mono text-[10px] tracking-widest text-white/30">{c.abbr}</span>
                  <span className="w-14 text-right font-mono text-[13px] tabular-nums text-white">
                    {String(t.h).padStart(2, "0")}:{String(t.m).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- right: configurator ---------- */}
        <div className="min-w-0">
          <div className="mb-8">
            <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight text-white sm:text-[44px]">
              World clock widget,
              <br />
              <span className="text-white/40">Nothing-style.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-white/55">
              A resizable Android home-screen widget in Nothing's dot-matrix design language —
              monochrome glass, printed dot type, a single red accent and the glyph interface
              pulsing on the hour. Tune it here, then drop it on your Phone (2a) / Phone (3) home screen.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <Section
              index="01"
              title="Presets"
              hint="Four ready-made layouts. Everything below stays editable after you pick one."
            >
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PRESETS.map((p) => {
                  const active = preset === p.name;
                  return (
                    <button
                      key={p.name}
                      onClick={() => {
                        setConfig((c) => ({ ...DEFAULT_CONFIG, ...c, ...p.config }));
                        setPreset(p.name);
                      }}
                      className={cn(
                        "rounded-md border px-3 py-3 text-left transition-all",
                        active
                          ? "border-[#E5322D] bg-[#E5322D]/10"
                          : "border-white/12 hover:border-white/40",
                      )}
                    >
                      <span className={cn("block font-mono text-[11px] uppercase tracking-[0.16em]", active ? "text-white" : "text-white/70")}>
                        {p.name}
                      </span>
                      <span className="mt-1 block font-mono text-[9px] tracking-widest text-white/30">
                        {p.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Section>

            <Section index="02" title="Grid size" hint="Android widget cells. Max 4 wide, 6 tall on this launcher grid.">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  [2, 2],
                  [3, 2],
                  [4, 2],
                  [4, 4],
                  [2, 4],
                ].map(([c, r]) => (
                  <button
                    key={`${c}-${r}`}
                    onClick={() => patch({ cols: c, rows: r })}
                    className={cn(
                      "rounded-md border px-3 py-2 font-mono text-[11px] tracking-[0.14em] transition",
                      config.cols === c && config.rows === r
                        ? "border-white bg-white text-black"
                        : "border-white/15 text-white/60 hover:border-white/40 hover:text-white",
                    )}
                  >
                    {c}×{r}
                  </button>
                ))}
                <span className="ml-1 font-mono text-[10px] tracking-[0.16em] text-white/30">
                  GRID {COLS}×{ROWS}
                </span>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <Stepper label="Columns" value={config.cols} min={2} max={COLS} onChange={(v) => patch({ cols: v })} />
                <Stepper label="Rows" value={config.rows} min={2} max={ROWS} onChange={(v) => patch({ rows: v })} />
              </div>
            </Section>

            <Section index="03" title="Surface" hint="How the widget sits on the wallpaper. Transparent inherits the wallpaper and adds a text shadow.">
              <Segmented<Skin>
                value={config.skin}
                onChange={(v) => patch({ skin: v })}
                options={[
                  { value: "transparent", label: "Transparent" },
                  { value: "dark", label: "Dark" },
                  { value: "light", label: "Light" },
                  { value: "glass", label: "Glass" },
                ]}
              />
              <div className="mt-4">
                <span className="mb-2 block font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/35">
                  Accent
                </span>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(ACCENTS) as (keyof typeof ACCENTS)[]).map((k) => (
                    <Swatch
                      key={k}
                      name={k}
                      color={ACCENTS[k]}
                      active={config.accent === k}
                      onClick={() => patch({ accent: k })}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <Switch
                  checked={glyph}
                  onChange={setGlyph}
                  label="Glyph interface"
                  hint="Light strips on the phone's rear"
                />
              </div>
            </Section>

            <Section index="04" title="Typography & data">
              <Segmented
                value={config.style}
                onChange={(v) => patch({ style: v })}
                options={[
                  { value: "matrix", label: "Dot matrix" },
                  { value: "clean", label: "Clean" },
                ]}
              />
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Switch checked={config.hour24} onChange={(v) => patch({ hour24: v })} label="24-hour" hint="Off shows AM / PM" />
                <Switch checked={config.showSeconds} onChange={(v) => patch({ showSeconds: v })} label="Seconds" hint="Red tick + running count" />
                <Switch checked={config.showDate} onChange={(v) => patch({ showDate: v })} label="Dates" hint="Per-city day + month" />
                <Switch checked={config.showAbbr} onChange={(v) => patch({ showAbbr: v })} label="Airport codes" hint="LDN · NYC · TYO chips" />
                <Switch checked={config.showDelta} onChange={(v) => patch({ showDelta: v })} label="Time differences" hint="+9H relative to hero" />
                <Switch checked={config.analogMain} onChange={(v) => patch({ analogMain: v })} label="Analog hero" hint="On 4×4 layouts" />
              </div>
            </Section>

            <Section
              index="05"
              title="Cities"
              hint="Tap the code chip to make a city the hero clock. Six cities fit on the largest layout."
            >
              <CityPicker
                selected={config.cities}
                homeId={config.homeId}
                now={now}
                hour24={config.hour24}
                onAdd={addCity}
                onRemove={removeCity}
                onSetHome={setHome}
                onMove={moveCity}
              />
            </Section>

            <Section
              index="06"
              title="Time travel"
              hint="Scrub the offset to sanity-check the widget across time zones — handy before booking a call."
              aside={
                <button
                  onClick={() => setTravel(0)}
                  className="rounded-md border border-white/20 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/70 transition hover:border-white hover:text-white"
                >
                  Reset
                </button>
              }
            >
              <input
                type="range"
                min={-12}
                max={12}
                step={0.5}
                value={travel}
                onChange={(e) => setTravel(Number(e.target.value))}
              />
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-white/40">
                <span>−12H</span>
                <span className={cn("tabular-nums", travel !== 0 ? "text-[#E5322D]" : "text-white/70")}>
                  {travel === 0 ? "REAL TIME" : `${travel > 0 ? "+" : ""}${travel}H SHIFTED`}
                </span>
                <span>+12H</span>
              </div>
            </Section>

            <Section index="07" title="Add it to your phone" hint="Works on Nothing Phone (1), (2), (2a), (3a) and (3) running Nothing OS 2.0 or newer.">
              <div className="space-y-2.5">
                {STEPS.map((s) => (
                  <div key={s.n} className="flex gap-3 rounded-md border border-white/10 px-3 py-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#E5322D]">{s.n}</span>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/85">
                        {s.title}
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-white/45">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={copyConfig}
                  className="rounded-md bg-[#E5322D] px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white transition hover:bg-[#ff4038]"
                >
                  Copy widget spec
                </button>
                <button
                  onClick={() => {
                    setConfig(DEFAULT_CONFIG);
                    setPreset("Nothing");
                    flash("Reset to the default layout");
                  }}
                  className="rounded-md border border-white/20 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/70 transition hover:border-white hover:text-white"
                >
                  Reset all
                </button>
              </div>
            </Section>
          </div>

          <p className="mt-6 font-mono text-[10px] leading-relaxed tracking-wide text-white/25">
            Interactive design spec — a web mock of an Android app widget, not an installable APK.
            Times are computed live in the browser using the IANA time-zone database shipped with your device.
          </p>
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-white/20 bg-[#111113] px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-white shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
