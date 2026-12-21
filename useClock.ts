import { useEffect, useState } from "react";

/** Ticking clock. Returns a Date refreshed every `ms`. */
export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return now;
}

/** Measure an element's box so the widget can typeset itself. */
export function useMeasure<T extends HTMLElement>() {
  const [ref, setRef] = useState<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!ref) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setSize({ width: r.width, height: r.height });
    });
    ro.observe(ref);
    return () => ro.disconnect();
  }, [ref]);
  return { setRef, ...size };
}
