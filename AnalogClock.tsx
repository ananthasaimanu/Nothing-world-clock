import { cn } from "../utils/cn";

type Props = {
  h: number;
  m: number;
  s: number;
  size: number;
  accent: string;
  ink: string;
  dim: string;
  showSeconds?: boolean;
  isNight?: boolean;
  className?: string;
};

export default function AnalogClock({
  h,
  m,
  s,
  size,
  accent,
  ink,
  dim,
  showSeconds = true,
  isNight = false,
  className,
}: Props) {
  const c = size / 2;
  const r = size / 2 - 2;
  const totalSeconds = h * 3600 + m * 60 + s;
  const secAngle = (totalSeconds % 60) * 6;
  const minAngle = ((totalSeconds / 60) % 60) * 6;
  const hourAngle = ((totalSeconds / 3600) % 12) * 30;

  const ticks = Array.from({ length: 60 }, (_, i) => i);
  const major = [0, 15, 30, 45];

  const hand = (len: number, w: number, angle: number, color: string, tail = 0) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    const x = Math.cos(rad);
    const y = Math.sin(rad);
    return (
      <line
        x1={c - x * tail}
        y1={c - y * tail}
        x2={c + x * len}
        y2={c + y * len}
        stroke={color}
        strokeWidth={w}
        strokeLinecap="round"
      />
    );
  };

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn("shrink-0", className)}>
      {/* face */}
      <circle cx={c} cy={c} r={r} fill="none" stroke={dim} strokeWidth={1} opacity={0.5} />
      {/* minute ticks */}
      {ticks.map((i) => {
        const a = ((i * 6 - 90) * Math.PI) / 180;
        const isMajor = major.includes(i);
        const outer = r - 2;
        const inner = isMajor ? outer - size * 0.055 : outer - size * 0.022;
        return (
          <line
            key={i}
            x1={c + Math.cos(a) * inner}
            y1={c + Math.sin(a) * inner}
            x2={c + Math.cos(a) * outer}
            y2={c + Math.sin(a) * outer}
            stroke={isMajor ? ink : dim}
            strokeWidth={isMajor ? size * 0.018 : size * 0.012}
            strokeLinecap="round"
            opacity={isMajor ? 0.95 : 0.5}
          />
        );
      })}
      {isNight && (
        <circle cx={c} cy={c} r={r - size * 0.1} fill={ink} opacity={0.05} />
      )}
      {hand(size * 0.22, size * 0.052, hourAngle, ink)}
      {hand(size * 0.33, size * 0.038, minAngle, ink)}
      {showSeconds && hand(size * 0.37, size * 0.014, secAngle, accent, size * 0.1)}
      <circle cx={c} cy={c} r={size * 0.022} fill={accent} />
    </svg>
  );
}
