"use client";

import {
  BookOpen,
  CalendarDays,
  CheckCircle,
  Code,
  MapPin,
  Users,
} from "lucide-react";
import Link from "next/link";

import HeaderPageChild from "@/components/pages/page-header-child";
import { SectionHeading } from "@/components/pages/section-heading";
import { Timeline } from "@/components/pages/timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useTranslation } from "@/contexts/locale-context";


export default function EducationPage() {
  const { t, tList } = useTranslation();

  const coursesList = (tList("education.coursesList") as string[]) || [];
  const activitiesList = (tList("education.activitiesList") as string[]) || [];

  const timeline = [
    { key: "uniStart", period: t("periods.uniStart") },
    { key: "coreCS", period: t("periods.coreCourses") },
    { key: "personal", period: t("periods.board") },
    { key: "professional", period: t("periods.apetech") },
  ].map(({ key, period }) => ({
    period,
    title: t(`education.timeline.${key}`),
    description: t(`education.timeline.${key}Desc`),
  }));

  const philosophyItems = [
    {
      icon: Code,
      title: t("education.philosophy.build"),
      description: t("education.philosophy.buildDesc"),
    },
    {
      icon: Users,
      title: t("education.philosophy.others"),
      description: t("education.philosophy.othersDesc"),
    },
    {
      icon: BookOpen,
      title: t("education.philosophy.improve"),
      description: t("education.philosophy.improveDesc"),
    },
  ];

  return (
    <div className="px-4 md:px-6">
      <HeaderPageChild
        text={t("education.title")}
        subtitle={t("education.subtitle")}
      />

      <section className="mb-16">
        <SectionHeading>{t("education.formal")}</SectionHeading>

        <SpotlightCard>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                  {t("education.degree")}
                </h3>
                <Badge className="border border-primary-accent/40 bg-primary-accent/10 px-2.5 py-0.5 text-xs font-semibold text-primary-accent">
                  {t("education.gpa")}
                </Badge>
              </div>
              <p className="text-base font-semibold text-foreground">
                {t("education.school")}
              </p>

              <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-secondary-text">
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4" />
                  {t("education.location")}
                </span>
                <span className="flex items-center gap-1.5 tabular-nums">
                  <CalendarDays className="size-4" />
                  {t("periods.university")}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-secondary-text border-l-2 border-elevated-border pl-4">
                {t("education.desc")}
              </p>

              <div className="mt-6">
                <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary-text">
                  <Users className="size-4 text-primary-accent" />
                  {t("education.activities")}
                </h4>
                <ul className="space-y-2.5">
                  {activitiesList.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2.5 text-sm text-secondary-text leading-relaxed"
                    >
                      <CheckCircle
                        className="mt-0.5 size-4 shrink-0 text-emerald-500/80"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-elevated-border pt-6 lg:border-t-0 lg:border-l lg:border-elevated-border lg:pt-0 lg:pl-8">
              <h4 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary-text">
                <BookOpen className="size-4 text-primary-accent" />
                {t("education.courses")}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {coursesList.map((course) => (
                  <span
                    key={course}
                    className="rounded-lg bg-elevated/40 border border-elevated-border px-3 py-2 text-xs font-medium text-secondary-text hover:border-primary-accent/30 hover:text-foreground transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </section>

      <div className="mb-16">
        <Timeline title={t("education.timeline.title")} items={timeline} />
      </div>

      <section className="text-center">
        <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
          {t("education.philosophy.title")}
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-sm leading-relaxed text-secondary-text italic">
          “{t("education.philosophy.quote")}”
        </p>

        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {philosophyItems.map((item, index) => (
            <SpotlightCard
              key={index}
              delay={index * 0.03}
              className="text-center flex flex-col items-center"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl border border-elevated-border bg-elevated/60 text-primary-accent">
                <item.icon className="size-6" />
              </div>
              <h3 className="mb-2 font-bold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-secondary-text max-w-xs">
                {item.description}
              </p>
            </SpotlightCard>
          ))}
        </div>

        <Button
          asChild
          className="bg-brand font-bold text-white shadow-lg hover:opacity-90"
        >
          <Link href="/contact">{t("common.contact")}</Link>
        </Button>
      </section>
    </div>
  );
}
