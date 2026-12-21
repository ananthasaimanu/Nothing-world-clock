import { useEffect, useState } from "react";

/** Scales an element to fit its container width, keeping layout height in sync. */
export function useFitScale(baseWidth: number, max = 1) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(max);
  useEffect(() => {
    if (!ref) return;
    const update = () => {
      const w = ref.clientWidth;
      const next = Math.min(max, w / baseWidth);
      setScale(Number.isFinite(next) && next > 0 ? next : max);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(ref);
    return () => ro.disconnect();
  }, [ref, baseWidth, max]);
  return { setRef, scale };
}
