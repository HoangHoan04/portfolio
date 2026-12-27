"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Counts up to `end` once it scrolls into view. The final value is in the HTML from the start. */
function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduceMotion) return;
    const controls = animate(0, end, {
      duration: 1,
      ease: "easeOut",
      onUpdate: (value) => {
        node.textContent = `${Math.round(value)}${suffix}`;
      },
    });
    return () => {
      controls.stop();
      node.textContent = `${end}${suffix}`;
    };
  }, [inView, end, suffix, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {`${end}${suffix}`}
    </span>
  );
}

export { Counter };
