"use client";

import { Trophy } from "lucide-react";

import { HomeCardGrid } from "@/components/profile/home-card-grid";
import { achievements } from "@/constants/achievements";
import { useTranslation } from "@/contexts/locale-context";

function HomeAchievementsGrid() {
  const { t } = useTranslation();

  return (
    <HomeCardGrid
      icon={Trophy}
      href="/experience"
      viewAllKey="home.achievements.viewAll"
      cards={achievements.map((item) => ({
        id: item.id,
        title: t(item.titleKey),
        description: t(item.descKey),
        period: t(item.periodKey),
        gradient: item.gradient,
      }))}
    />
  );
}

export { HomeAchievementsGrid };
