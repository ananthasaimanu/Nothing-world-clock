import { useMemo } from "react";
import { layout } from "../lib/dotfont";
import { cn } from "../utils/cn";

type Props = {
  text: string;
  /** distance between dot centres, px */
  pitch?: number;
  /** dot radius as a fraction of pitch */
  radius?: number;
  className?: string;
  /** subtle irregular dot sizes, like printed dot-matrix type */
  texture?: boolean;
  baseline?: "top" | "middle";
};

export default function DotText({
  text,
  pitch = 4,
  radius = 0.3,
  className,
  texture = true,
  baseline = "top",
}: Props) {
  const dotR = pitch * radius;
  const { dots, width, height } = useMemo(
    () => layout(text, pitch, dotR, texture),
    [text, pitch, dotR, texture],
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("overflow-visible shrink-0", className)}
      style={baseline === "middle" ? { transform: "translateY(50%)" } : undefined}
      aria-hidden
      focusable="false"
    >
      {dots.map((d) => (
        <circle key={d.key} cx={d.cx} cy={d.cy} r={d.r} fill="currentColor" />
      ))}
    </svg>
  );
}
