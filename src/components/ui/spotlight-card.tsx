"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** Card with a soft brand-coloured glow that follows the pointer. */
function SpotlightCard({ children, className, delay = 0 }: SpotlightCardProps) {
  const reduceMotion = useReducedMotion();

  // The position goes straight to CSS variables, so moving the pointer never re-renders the card.
  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-elevated-border bg-elevated/50 p-6 transition-colors duration-300 hover:border-primary-accent/40",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(280px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgba(225,48,108,0.1),transparent_80%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {children}
    </motion.div>
  );
}

export { SpotlightCard };
