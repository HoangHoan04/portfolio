"use client";

import { motion } from "motion/react";

import { SectionCard } from "@/components/pages/section-card";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export type TimelineItem = {
  period: string;
  title: string;
  description: string;
};

/** Vertical timeline, oldest first. The last item is highlighted. */
function Timeline({ title, items }: { title: string; items: TimelineItem[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <SectionCard>
      <h2 className="mb-8 text-center text-xl font-bold tracking-tight text-foreground md:text-2xl">
        {title}
      </h2>
      <ol className="relative space-y-7 border-l border-elevated-border pl-6">
        {items.map((item, index) => {
          const isLatest = index === items.length - 1;
          return (
            <motion.li
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
            >
              <span
                className={cn(
                  "absolute -left-8 top-1 size-4 rounded-full border",
                  isLatest
                    ? "border-primary-accent bg-primary-accent ring-4 ring-primary-accent/20"
                    : "border-secondary-text/50 bg-elevated",
                )}
              />
              <span
                className={cn(
                  "text-sm font-semibold tabular-nums",
                  isLatest ? "text-primary-accent" : "text-secondary-text",
                )}
              >
                {item.period}
              </span>
              <div className="mt-1 sm:mt-0">
                <h3 className="font-bold text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </SectionCard>
  );
}

export { Timeline };
