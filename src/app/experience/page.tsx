"use client";


import HeaderPageChild from "@/components/pages/page-header-child";
import { CtaCard } from "@/components/pages/cta-card";
import { SectionHeading } from "@/components/pages/section-heading";
import { Timeline } from "@/components/pages/timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useTranslation } from "@/contexts/locale-context";
import { getAssetPath } from "@/lib/utils";
import {
  Briefcase,
  ChartBar,
  CheckCircle,
  Download,
  Lightbulb,
  MapPin,
  Star,
  Trophy,
  UserPlus,
  Users,
} from "lucide-react";

export default function ExperiencePage() {
  const { t, tList } = useTranslation();

  const experience = {
    title: t("experience.roles.webDev"),
    company: "APETECH Solutions",
    location: t("about.personalInfo.addressNewValue"),
    period: t("periods.apetech"),
    type: t("experience.roles.fulltime"),
    description: t("experience.apetech.desc"),
    responsibilities: tList("experience.apetech.resp"),
    technologies: [
      "React",
      "Angular",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
    ],
    achievements: tList("experience.apetech.achieve"),
  };

  const activities = [
    {
      title: t("experience.activities.studentBoard.title"),
      role: t("experience.activities.studentBoard.role"),
      period: t("periods.board"),
      description: t("experience.activities.studentBoard.desc"),
    },
  ];

  const growth = [
    { year: "2022", period: t("periods.uniStart") },
    { year: "2023", period: t("periods.coreCourses") },
    { year: "2024", period: t("periods.board") },
    { year: "2025", period: t("periods.apetech") },
  ].map(({ year, period }) => ({
    period,
    title: t(`experience.growth.y${year}Level`),
    description: t(`experience.growth.y${year}Skills`),
  }));

  const workStyles = [
    {
      title: t("experience.workStyle.agile.title"),
      description: t("experience.workStyle.agile.desc"),
      icon: Users,
    },
    {
      title: t("experience.workStyle.problemSolver.title"),
      description: t("experience.workStyle.problemSolver.desc"),
      icon: Lightbulb,
    },
    {
      title: t("experience.workStyle.learner.title"),
      description: t("experience.workStyle.learner.desc"),
      icon: ChartBar,
    },
    {
      title: t("experience.workStyle.quality.title"),
      description: t("experience.workStyle.quality.desc"),
      icon: Star,
    },
    {
      title: t("experience.workStyle.teamPlayer.title"),
      description: t("experience.workStyle.teamPlayer.desc"),
      icon: UserPlus,
    },
    {
      title: t("experience.workStyle.results.title"),
      description: t("experience.workStyle.results.desc"),
      icon: Trophy,
    },
  ];

  return (
    <div className="px-4 md:px-6">
      <HeaderPageChild
        text={t("experience.title")}
        subtitle={t("experience.subtitle")}
      />

      <section className="mb-16">
        <SectionHeading>{t("experience.title")}</SectionHeading>

        <SpotlightCard className="relative overflow-hidden">
          

          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-elevated-border bg-elevated/60 text-primary-accent">
                <Briefcase className="size-6" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-foreground group-hover:text-primary-accent transition-colors">
                  {experience.title}
                </h3>
                <p className="text-base font-semibold text-foreground">
                  {experience.company}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-secondary-text">
                  <MapPin className="size-3.5 text-secondary-text" />
                  {experience.location}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2 self-start sm:self-auto">
              <span className="text-sm font-bold text-primary-accent tabular-nums">
                {experience.period}
              </span>
              <Badge className="border border-elevated-border bg-elevated/80 px-2.5 py-0.5 text-xs font-semibold text-secondary-text hover:bg-elevated-hover">
                {experience.type}
              </Badge>
            </div>
          </div>

          <p className="mb-6 text-sm leading-relaxed text-secondary-text border-l-2 border-elevated-border pl-4">
            {experience.description}
          </p>

          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-secondary-text">
                {t("experience.responsibilities")}
              </h4>
              <ul className="space-y-3">
                {experience.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary-text"
                  >
                    <CheckCircle className="mt-0.5 size-4 shrink-0 text-emerald-500/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-secondary-text">
                {t("experience.achievements")}
              </h4>
              <ul className="space-y-3">
                {experience.achievements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary-text"
                  >
                    <Trophy className="mt-0.5 size-4 shrink-0 text-amber-500/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-elevated-border pt-5">
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-secondary-text">
              {t("experience.technologies")}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {experience.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-elevated/40 border border-elevated-border px-3 py-1 text-xs font-medium text-secondary-text hover:border-primary-accent/30 hover:text-foreground transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </section>

      <section className="mb-16">
        <SectionHeading>{t("experience.activities.title")}</SectionHeading>

        <div className="grid grid-cols-1 gap-6">
          {activities.map((activity, index) => (
            <SpotlightCard
              key={activity.title as string}
              delay={index * 0.05}
            >
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl border border-elevated-border bg-elevated/60 text-primary-accent">
                <Users className="size-5" />
              </div>
              <span className="text-xs font-bold text-primary-accent tabular-nums">
                {activity.period}
              </span>
              <h3 className="mt-1 mb-0.5 text-lg font-bold text-foreground">
                {activity.title}
              </h3>
              <p className="mb-3 text-xs font-medium text-secondary-text uppercase tracking-wide">
                {activity.role}
              </p>
              <p className="text-sm leading-relaxed text-secondary-text">
                {activity.description}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <div className="mb-16">
        <Timeline title={t("about.journey.title")} items={growth} />
      </div>

      <section className="mb-16">
        <SectionHeading>{t("experience.workStyle.title")}</SectionHeading>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workStyles.map((style, index) => {
            const Icon = style.icon;
            return (
              <SpotlightCard
                key={style.title as string}
                delay={index * 0.03}
              >
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl border border-elevated-border bg-elevated/60 text-primary-accent">
                  <Icon className="size-6" />
                </div>
                <h3 className="mb-2 font-bold text-foreground">
                  {style.title}
                </h3>
                <p className="text-sm leading-relaxed text-secondary-text">
                  {style.description}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <CtaCard
        title={t("experience.cta")}
        description={t("experience.ctaDesc")}
        buttonLabel={t("common.contact")}
      >
        <Button
          asChild
          variant="outline"
          className="border-elevated-border bg-elevated"
        >
          <a
            href={getAssetPath("/files/CV___Hoang_Hoan.pdf")}
            download="Hoang-Dinh-Hoan-CV.pdf"
          >
            <Download />
            {t("common.downloadCv")}
          </a>
        </Button>
      </CtaCard>
    </div>
  );
}
