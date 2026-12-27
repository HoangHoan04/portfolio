"use client";

import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { useTranslation } from "@/contexts/locale-context";
import { cn } from "@/lib/utils";

export type HomeCard = {
  id: string;
  title: string;
  description: string;
  period: string;
  gradient: string;
};

type HomeCardGridProps = {
  cards: HomeCard[];
  icon: LucideIcon;
  href: string;
  viewAllKey: string;
};

/** Square cards of the Education and Achievements tabs, all leading to one page. */
function HomeCardGrid({ cards, icon: Icon, href, viewAllKey }: HomeCardGridProps) {
  const { t } = useTranslation();

  return (
    <div className="px-4 py-3 md:px-0">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {cards.map((card) => (
          <Link
            key={card.id}
            href={href}
            className="group relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-xl border border-elevated-border p-3 text-white transition-all duration-300 hover:-translate-y-1 hover:border-primary-accent/40 hover:shadow-lg sm:p-4"
          >
            <div
              className={cn(
                "absolute inset-0 bg-linear-to-br transition-transform duration-500 group-hover:scale-105",
                card.gradient,
              )}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-transparent" />
            <Icon className="relative size-8" strokeWidth={1.5} />
            <div className="relative">
              <p className="text-xs text-white/85">{card.period}</p>
              <p className="mt-1 line-clamp-2 text-sm font-bold leading-snug sm:text-base">
                {card.title}
              </p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">
                {card.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <ViewAllLink href={href} label={t(viewAllKey)} />
    </div>
  );
}

function ViewAllLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="py-5 text-center">
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-accent hover:underline"
      >
        {label}
        <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}

export { HomeCardGrid, ViewAllLink };
