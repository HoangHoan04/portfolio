"use client";

import { GraduationCap } from "lucide-react";

import { HomeCardGrid } from "@/components/profile/home-card-grid";
import { certificates } from "@/constants/certificates";
import { useTranslation } from "@/contexts/locale-context";

function HomeCertificatesGrid() {
  const { t } = useTranslation();

  return (
    <HomeCardGrid
      icon={GraduationCap}
      href="/education"
      viewAllKey="home.certificates.viewAll"
      cards={certificates.map((item) => ({
        id: item.id,
        title: t(item.titleKey),
        description: t(item.issuerKey),
        period: t(item.periodKey),
        gradient: item.gradient,
      }))}
    />
  );
}

export { HomeCertificatesGrid };
