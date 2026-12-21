import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function Section({
  index,
  title,
  hint,
  children,
  aside,
}: {
  index: string;
  title: string;
  hint?: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="border-t border-white/10 py-6 first:border-t-0 first:pt-0">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#E5322D]">{index}</span>
          <h2 className="font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-white">
            {title}
          </h2>
        </div>
        {aside}
      </div>
      {hint && (
        <p className="mb-4 max-w-md font-mono text-[10.5px] leading-relaxed tracking-wide text-white/40">
          {hint}
        </p>
      )}
      {children}
    </section>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  size = "md",
}: {
  value: T;
  options: { value: T; label: string; sub?: string }[];
  onChange: (v: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "group flex items-center gap-2 rounded-md border px-3 transition-all duration-150",
              size === "sm" ? "py-1.5" : "py-2",
              active
                ? "border-white bg-white text-black"
                : "border-white/15 text-white/60 hover:border-white/40 hover:text-white",
            )}
          >
            <span
              className={cn(
                "font-mono uppercase tracking-[0.14em]",
                size === "sm" ? "text-[10px]" : "text-[11px]",
              )}
            >
              {o.label}
            </span>
            {o.sub && (
              <span className={cn("font-mono text-[9px] tracking-widest", active ? "text-black/45" : "text-white/30")}>
                {o.sub}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="group flex w-full items-center justify-between gap-4 rounded-md border border-white/10 px-3 py-2.5 text-left transition-colors hover:border-white/25"
    >
      <span className="min-w-0">
        <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-white/85">
          {label}
        </span>
        {hint && <span className="mt-0.5 block font-mono text-[9.5px] tracking-wide text-white/35">{hint}</span>}
      </span>
      <span
        className={cn(
          "relative h-[18px] w-[34px] shrink-0 rounded-full border transition-colors duration-200",
          checked ? "border-[#E5322D] bg-[#E5322D]/25" : "border-white/25 bg-white/5",
        )}
      >
        <span
          className={cn(
            "absolute top-[2px] h-[12px] w-[12px] rounded-full transition-all duration-200",
            checked ? "left-[18px] bg-[#E5322D]" : "left-[2px] bg-white/50",
          )}
        />
      </span>
    </button>
  );
}

export function Stepper({
  value,
  min,
  max,
  onChange,
  label,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-white/10 px-3 py-2">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/85">{label}</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          className="h-6 w-6 rounded border border-white/20 font-mono text-[12px] leading-none text-white/70 transition hover:border-white hover:text-white"
        >
          –
        </button>
        <span className="w-8 text-center font-mono text-[12px] tabular-nums text-white">{value}</span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          className="h-6 w-6 rounded border border-white/20 font-mono text-[12px] leading-none text-white/70 transition hover:border-white hover:text-white"
        >
          +
        </button>
      </div>
    </div>
  );
}

export function Swatch({
  color,
  active,
  onClick,
  name,
}: {
  color: string;
  active: boolean;
  onClick: () => void;
  name: string;
}) {
  return (
    <button
      onClick={onClick}
      title={name}
      className={cn(
        "flex items-center gap-2 rounded-md border px-2.5 py-2 transition-all",
        active ? "border-white bg-white/10" : "border-white/15 hover:border-white/40",
      )}
    >
      <span className="h-3.5 w-3.5 rounded-full" style={{ background: color }} />
      <span className={cn("font-mono text-[10px] uppercase tracking-[0.16em]", active ? "text-white" : "text-white/55")}>
        {name}
      </span>
    </button>
  );
}
