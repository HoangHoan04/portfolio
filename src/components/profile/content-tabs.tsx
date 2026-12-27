"use client";

import {
  Award,
  GraduationCap,
  Grid3X3,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { useTranslation } from "@/contexts/locale-context";
import { cn } from "@/lib/utils";

export type ContentTab = "projects" | "skills" | "education" | "achievements";

const tabs: { id: ContentTab; icon: LucideIcon }[] = [
  { id: "projects", icon: Grid3X3 },
  { id: "skills", icon: Sparkles },
  { id: "education", icon: GraduationCap },
  { id: "achievements", icon: Award },
];

function ContentTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: ContentTab;
  onTabChange: (tab: ContentTab) => void;
}) {
  const { t } = useTranslation();

  return (
    <div className="flex border-t border-elevated-border">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 py-3 text-xs font-semibold transition-colors duration-200 sm:flex-row sm:gap-2 sm:py-4 sm:text-sm",
              isActive
                ? "text-foreground"
                : "text-secondary-text hover:text-foreground",
            )}
          >
            <tab.icon className="size-4 shrink-0" />
            {t(`home.tabs.${tab.id}`)}
            {isActive && (
              <span className="absolute inset-x-0 -top-px h-0.5 bg-brand" />
            )}
          </button>
        );
      })}
    </div>
  );
}

export { ContentTabs };
