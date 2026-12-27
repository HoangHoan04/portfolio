"use client";

import { CtaCard } from "@/components/pages/cta-card";
import HeaderPageChild from "@/components/pages/page-header-child";
import { SectionCard } from "@/components/pages/section-card";
import { GitHubContributionsSection } from "@/components/skills/github-contributions-section";
import { Counter } from "@/components/ui/counter";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import {
  SKILL_ICON_MAP,
  skillStats,
  softSkills,
  technicalGroups,
  toolsGroups,
  type SkillItem,
} from "@/constants/skills-data";
import { useTranslation } from "@/contexts/locale-context";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Clock,
  Code,
  Lightbulb,
  MessageCircleMore,
  Package,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const statIcons: Record<string, React.ElementType> = {
  code: Code,
  box: Package,
  calendar: Clock,
  github: Code,
};

const softIcons: Record<string, React.ElementType> = {
  users: Users,
  comments: MessageCircleMore,
  lightbulb: Lightbulb,
  refresh: Clock,
  clock: Clock,
  book: BookOpen,
};

function SkillCard({
  skill,
  name,
  delay = 0,
}: {
  skill: SkillItem;
  name: string;
  delay?: number;
}) {
  const iconSrc = SKILL_ICON_MAP[skill.icon];

  return (
    <SpotlightCard
      delay={delay}
      className="flex h-full flex-col justify-between p-5"
    >
      <div>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl border border-elevated-border bg-elevated/60 p-2 shadow-inner group-hover:border-primary-accent/30">
            {iconSrc ? (
              <Image
                src={iconSrc}
                alt={name}
                width={22}
                height={22}
                className="object-contain"
              />
            ) : (
              <Code className="size-5 text-primary-accent" />
            )}
          </div>
          <span className="font-bold tracking-tight text-foreground">
            {name}
          </span>
        </div>
      </div>

      {skill.tags && skill.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skill.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-elevated-border bg-elevated/20 px-2 py-0.5 text-xs font-medium text-secondary-text transition-colors hover:border-primary-accent/30 hover:text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </SpotlightCard>
  );
}

export default function SkillsPage() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<
    "technical" | "tools" | "soft"
  >("technical");
  const [activeSubTab, setActiveSubTab] = useState(0);
  const [githubContributions, setGithubContributions] = useState<number | null>(
    null,
  );

  const categoryTabs = [
    { id: "technical" as const, label: t("skills.tabs.technical") },
    { id: "tools" as const, label: t("skills.tabs.tools") },
    { id: "soft" as const, label: t("skills.tabs.soft") },
  ];

  const currentGroups = useMemo(() => {
    return activeCategory === "technical" ? technicalGroups : toolsGroups;
  }, [activeCategory]);

  return (
    <div className="px-4 md:px-6">
      <HeaderPageChild
        text={`${t("skills.header.titleMain")} ${t("skills.header.titleGradient")}`}
        subtitle={t("skills.header.desc")}
      />

      <div className="mb-14 grid grid-cols-2 gap-4 md:grid-cols-4">
        {skillStats.map((stat, index) => {
          const Icon = statIcons[stat.icon] ?? Code;
          const isCommitsStat = stat.icon === "github";
          const statValue =
            isCommitsStat && githubContributions !== null
              ? githubContributions
              : stat.value;
          const statSuffix =
            isCommitsStat && githubContributions !== null ? "" : stat.suffix;

          return (
            <SectionCard
              key={stat.labelKey}
              delay={index * 0.04}
              className="relative overflow-hidden border border-elevated-border bg-elevated/40 p-5 text-center backdrop-blur-sm hover:border-primary-accent/30"
            >
              <Icon className="mx-auto mb-2 size-5 text-primary-accent" />
              <p className="text-3xl font-extrabold leading-none mb-1">
                <Counter end={statValue} suffix={statSuffix} />
              </p>
              <p className="text-xs font-bold uppercase tracking-wider text-secondary-text">
                {t(stat.labelKey)}
              </p>
            </SectionCard>
          );
        })}
      </div>

      <GitHubContributionsSection onTotalChange={setGithubContributions} />

      <div className="mb-10 flex justify-center">
        <div className="inline-flex rounded-xl border border-elevated-border bg-elevated/60 p-1 backdrop-blur-sm">
          {categoryTabs.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.id);
                  setActiveSubTab(0);
                }}
                className={cn(
                  "relative cursor-pointer rounded-lg px-3 py-2.5 text-xs sm:px-5 font-semibold uppercase tracking-wider transition-colors duration-300",
                  isSelected
                    ? "text-white"
                    : "text-secondary-text hover:text-foreground",
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="active-skill-category"
                    className="absolute inset-0 rounded-lg bg-brand shadow-md"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeCategory !== "soft" && (
        <>
          <div className="mb-8 flex flex-wrap justify-center gap-1.5">
            {currentGroups.map((group, index) => {
              const isSubSelected = activeSubTab === index;
              return (
                <button
                  key={group.labelKey}
                  type="button"
                  onClick={() => setActiveSubTab(index)}
                  className={cn(
                    "relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200",
                    isSubSelected
                      ? "border border-primary-accent/40 bg-primary-accent/10 text-primary-accent"
                      : "border border-elevated-border text-secondary-text hover:border-primary-accent/30 hover:text-foreground",
                  )}
                >
                  {t(group.labelKey)}
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {currentGroups[activeSubTab]?.skills.map((skill, index) => {
                const name =
                  skill.name ??
                  (skill.nameKey ? (t(skill.nameKey) as string) : "");
                return (
                  <motion.div
                    key={`${name}-${index}`}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      reduceMotion
                        ? undefined
                        : { opacity: 0, scale: 0.96, y: 8 }
                    }
                    transition={{ duration: 0.3, delay: index * 0.015 }}
                  >
                    <SkillCard skill={skill} name={name} delay={0} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      {activeCategory === "soft" && (
        <div className="mb-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {softSkills.map((skill, index) => {
            const Icon = softIcons[skill.icon] ?? Users;
            return (
              <SectionCard
                key={skill.nameKey}
                delay={index * 0.04}
                className="group flex flex-col items-center text-center border border-elevated-border bg-elevated/20 p-6 hover:border-primary-accent/30 hover:bg-elevated/40"
              >
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-elevated-border bg-elevated/60 shadow-inner transition-colors group-hover:border-primary-accent/40 group-hover:bg-primary-accent/10">
                  <Icon className="size-6 text-primary-accent transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="mb-2 font-bold tracking-tight text-foreground">
                  {t(skill.nameKey)}
                </h3>
                <p className="text-sm leading-relaxed text-secondary-text max-w-xs">
                  {t(skill.descKey)}
                </p>
              </SectionCard>
            );
          })}
        </div>
      )}

      <CtaCard
        title={t("skills.cta.title")}
        description={t("skills.cta.desc")}
        buttonLabel={t("skills.cta.button")}
      />
    </div>
  );
}
