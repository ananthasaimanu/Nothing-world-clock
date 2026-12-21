import type { ReactNode } from "react";
import { cn } from "../utils/cn";

/* ---------- tiny status-bar / dock iconography, Nothing monochrome ---------- */

const Glyph = ({ d, className }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={cn("h-[52%] w-[52%]", className)} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export const APP_GLYPHS: { name: string; d: string }[] = [
  { name: "Phone", d: "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2Z" },
  { name: "Messages", d: "M4 5h16v10H9l-5 4V5Z" },
  { name: "Camera", d: "M4 8h3l2-2h6l2 2h3v10H4V8Zm8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" },
  { name: "Browser", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c3 4 3 14 0 18M12 3c-3 4-3 14 0 18" },
  { name: "Gallery", d: "M4 5h16v14H4V5Zm2 10 4-5 3 4 2-2 3 3" },
  { name: "Settings", d: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm8 3-2 1 0 0 1 2-2 2-2-1-2 1-1 2h-2l-1-2-2-1-2 1-2-2 1-2-1-2 2-2 2 1 2-1 1-2h2l1 2 2 1 2-1 2 2-1 2Z" },
  { name: "Weather", d: "M7 16a4 4 0 0 1 .5-8 5 5 0 0 1 9.5 1.5A3.5 3.5 0 0 1 17 16H7Z" },
  { name: "Notes", d: "M6 3h9l4 4v14H6V3Zm3 7h8M9 14h8M9 18h5" },
  { name: "Music", d: "M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm10-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z" },
  { name: "Files", d: "M4 6h6l2 2h8v11H4V6Z" },
  { name: "Clock", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2" },
  { name: "Maps", d: "M9 3 3 5v16l6-2 6 2 6-2V3l-6 2-6-2Zm0 0v16m6-14v16" },
  { name: "Store", d: "M4 8h16l-1 12H5L4 8Zm4 0a4 4 0 0 1 8 0" },
  { name: "Recorder", d: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-7 8a7 7 0 0 0 14 0M12 18v3" },
];

function AppIcon({ name, d, dark }: { name: string; d: string; dark: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={cn(
          "flex aspect-square w-full items-center justify-center rounded-[26%] border",
          dark
            ? "border-white/15 bg-white/8 text-white/85"
            : "border-black/12 bg-black/[0.06] text-black/80",
        )}
        style={{ backdropFilter: "blur(6px)" }}
      >
        <Glyph d={d} />
      </div>
      <span
        className={cn(
          "max-w-full truncate font-mono text-[7.5px] tracking-wide",
          dark ? "text-white/55" : "text-black/55",
        )}
      >
        {name}
      </span>
    </div>
  );
}

export function AppTile({ index, dark }: { index: number; dark: boolean }) {
  const app = APP_GLYPHS[index % APP_GLYPHS.length];
  return <AppIcon name={app.name} d={app.d} dark={dark} />;
}

export function StatusBar({
  time,
  dark,
  battery = 72,
}: {
  time: string;
  dark: boolean;
  battery?: number;
}) {
  const ink = dark ? "text-white" : "text-black";
  const bar = dark ? "bg-white" : "bg-black";
  return (
    <div className={cn("relative flex items-center justify-between px-6 font-mono text-[11px]", ink)}>
      <span className="tracking-wider tabular-nums">{time}</span>
      <div className="flex items-center gap-1.5 opacity-90">
        {/* signal */}
        <svg viewBox="0 0 18 12" className="h-2.5 w-4">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={i * 4.4} y={9 - i * 2.6} width={2.6} height={3 + i * 2.6} rx={0.6} className={bar} opacity={i === 3 ? 0.35 : 1} />
          ))}
        </svg>
        {/* wifi */}
        <svg viewBox="0 0 16 12" className="h-2.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
          <path d="M1.5 4.5a10 10 0 0 1 13 0" />
          <path d="M4 7.4a6.5 6.5 0 0 1 8 0" />
          <circle cx="8" cy="10" r="0.9" fill="currentColor" stroke="none" />
        </svg>
        {/* battery */}
        <span className="flex items-center gap-[3px]">
          <span className="relative flex h-[11px] w-[22px] items-center rounded-[3px] border border-current p-[1.5px]">
            <span className={cn("h-full rounded-[1.5px]", bar)} style={{ width: `${battery}%` }} />
          </span>
          <span className={cn("h-[4px] w-[1.5px] rounded-r", bar)} />
        </span>
      </div>
    </div>
  );
}

export function Dock({ dark }: { dark: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center justify-around rounded-[26px] border px-3 py-2.5",
        dark ? "border-white/12 bg-white/8" : "border-black/10 bg-white/70",
      )}
      style={{ backdropFilter: "blur(10px)" }}
    >
      {APP_GLYPHS.slice(0, 4).map((a) => (
        <div key={a.name} className="w-[15%]">
          <AppIcon name="" d={a.d} dark={dark} />
        </div>
      ))}
    </div>
  );
}

export function SearchPill({ dark, hint }: { dark: boolean; hint: string }) {
  return (
    <div
      className={cn(
        "mx-auto flex w-[82%] items-center gap-2 rounded-full border px-3.5 py-2",
        dark ? "border-white/12 bg-white/8 text-white/60" : "border-black/10 bg-white/80 text-black/55",
      )}
      style={{ backdropFilter: "blur(10px)" }}
    >
      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" strokeLinecap="round" />
      </svg>
      <span className="font-mono text-[9px] tracking-[0.14em] uppercase">{hint}</span>
    </div>
  );
}

/* ---------- Nothing OS style dotted wallpaper, drawn procedurally ---------- */

export function Wallpaper({ variant }: { variant: "dark" | "light" }) {
  const dark = variant === "dark";
  const ink = dark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.16)";
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: dark
          ? "radial-gradient(115% 85% at 50% 6%, #191a1e 0%, #0b0b0d 52%, #050506 100%)"
          : "radial-gradient(115% 85% at 50% 6%, #ffffff 0%, #f0f0ee 55%, #e2e2df 100%)",
      }}
    >
      {/* dot field */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${ink} 1px, transparent 1.1px)`,
          backgroundSize: "13px 13px",
          maskImage: "radial-gradient(125% 78% at 50% 32%, black 18%, transparent 76%)",
          WebkitMaskImage: "radial-gradient(125% 78% at 50% 32%, black 18%, transparent 76%)",
        }}
      />
      {/* concentric dotted rings + single red accent */}
      <svg viewBox="0 0 336 728" className="absolute inset-0 h-full w-full">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={168}
            cy={318}
            r={54 + i * 44}
            fill="none"
            stroke={dark ? "#ffffff" : "#000000"}
            strokeOpacity={0.13 - i * 0.02}
            strokeWidth={1.4}
            strokeDasharray="1.6 8"
          />
        ))}
        <circle cx={168} cy={318} r={98} fill="none" stroke="#E5322D" strokeOpacity={dark ? 0.55 : 0.4} strokeWidth={1.6} strokeDasharray="1.6 8" />
        <path
          d="M 168 220 A 98 98 0 0 1 266 318"
          fill="none"
          stroke="#E5322D"
          strokeOpacity={dark ? 0.9 : 0.7}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
        <circle cx={266} cy={318} r={4} fill="#E5322D" opacity={0.95} />
        <circle cx={168} cy={318} r={2.5} fill={dark ? "#ffffff" : "#000000"} opacity={0.35} />
      </svg>
      {/* bottom fade so the dock stays legible */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background: dark
            ? "linear-gradient(to top, rgba(0,0,0,0.55), transparent)"
            : "linear-gradient(to top, rgba(255,255,255,0.55), transparent)",
        }}
      />
    </div>
  );
}

export function GlyphLights({ active }: { active: boolean }) {
  const paths = [
    "M326 74 C 320 30, 300 14, 258 10",
    "M330 96 L330 214",
    "M322 250 C 300 258, 288 268, 282 286",
    "M60 700 C 40 690, 22 668, 16 640",
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 336 728" className="h-full w-full">
        <defs>
          <filter id="glyphBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        {paths.map((d, i) => (
          <g key={i} className={active ? "glyph-strip" : ""} style={active ? { animationDelay: `${i * 0.22}s` } : undefined}>
            <path d={d} stroke="#ffffff" strokeWidth={9} fill="none" strokeLinecap="round" filter="url(#glyphBlur)" opacity={active ? 0.5 : 0.16} />
            <path d={d} stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={active ? 0.95 : 0.4} />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative rounded-[54px] p-[11px]"
      style={{
        background: "linear-gradient(150deg,#4a4a4d 0%,#1a1a1c 22%,#0d0d0e 55%,#333336 82%,#141416 100%)",
        boxShadow:
          "0 40px 90px -20px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.06)",
      }}
    >
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[128px] h-9 w-[3px] rounded-l bg-gradient-to-b from-zinc-500 to-zinc-800" />
      <span className="absolute -left-[3px] top-[178px] h-14 w-[3px] rounded-l bg-gradient-to-b from-zinc-500 to-zinc-800" />
      <span className="absolute -right-[3px] top-[150px] h-16 w-[3px] rounded-r bg-gradient-to-b from-zinc-500 to-zinc-800" />
      <div className="relative overflow-hidden rounded-[44px] bg-black" style={{ width: 336, height: 728 }}>
        {children}
      </div>
    </div>
  );
}
