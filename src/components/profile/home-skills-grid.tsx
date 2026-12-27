"use client";

import NextImage from "next/image";
import Link from "next/link";

import { ViewAllLink } from "@/components/profile/home-card-grid";
import { SKILL_ICON_MAP, technicalGroups } from "@/constants/skills-data";
import { useTranslation } from "@/contexts/locale-context";

const skills = technicalGroups.flatMap((group) => group.skills);

function HomeSkillsGrid() {
  const { t } = useTranslation();

  return (
    <div className="px-4 py-3 md:px-0">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-6">
        {skills.map((skill) => (
          <Link
            key={skill.name}
            href="/skills"
            className="group flex flex-col items-center gap-2.5 rounded-xl border border-elevated-border bg-elevated/50 px-2 py-4 transition-colors duration-300 hover:border-primary-accent/40"
          >
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105">
              <NextImage
                src={SKILL_ICON_MAP[skill.icon]}
                alt=""
                width={40}
                height={40}
                className="size-10 object-contain"
              />
            </span>
            <span className="flex min-h-8 items-center text-center text-xs font-semibold leading-tight">
              {skill.name}
            </span>
          </Link>
        ))}
      </div>
      <ViewAllLink href="/skills" label={t("home.skills.viewAll")} />
    </div>
  );
}

export { HomeSkillsGrid };
