"use client";

import { CalendarDays, Folder, Layers } from "lucide-react";

import { CtaCard } from "@/components/pages/cta-card";
import HeaderPageChild from "@/components/pages/page-header-child";
import { SectionHeading } from "@/components/pages/section-heading";
import { GitHubReposSection } from "@/components/projects/github-repos-section";
import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectVisual } from "@/components/projects/project-visual";
import { TechTag } from "@/components/projects/tech-tag";
import { Counter } from "@/components/ui/counter";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { portfolioProjects } from "@/constants/projects-data";
import { useTranslation } from "@/contexts/locale-context";
import { cn } from "@/lib/utils";

const technologyCount = new Set(
  portfolioProjects.flatMap((project) => project.technologies),
).size;

const stats = [
  {
    icon: Folder,
    value: portfolioProjects.length,
    labelKey: "projectsPage.statsProjects",
  },
  { icon: Layers, value: technologyCount, labelKey: "projectsPage.statsTech" },
  { icon: CalendarDays, value: 18, labelKey: "skills.stats.experience" },
];

export default function ProjectsPage() {
  const { t } = useTranslation();

  return (
    <div className="px-4 md:px-6">
      <HeaderPageChild
        text={t("projectsPage.title")}
        subtitle={t("projectsPage.subtitle")}
      />

      <div className="mb-14 grid grid-cols-3 gap-2 sm:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.labelKey}
            className="flex flex-col items-center gap-3 rounded-2xl border border-elevated-border bg-elevated/50 p-4 text-center sm:flex-row sm:p-5 sm:text-left"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-elevated-border bg-elevated">
              <stat.icon className="size-5 text-primary-accent" />
            </span>
            <div>
              <p className="text-2xl font-extrabold leading-none sm:text-3xl">
                <Counter end={stat.value} />
              </p>
              <p className="mt-1.5 text-xs leading-tight text-secondary-text sm:text-sm">
                {t(stat.labelKey)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <section className="mb-16">
        <SectionHeading>{t("projectsPage.featured")}</SectionHeading>
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {portfolioProjects.map((project, index) => {
            const isLead = index === 0;
            return (
              <SpotlightCard
                key={project.id}
                className={cn(
                  "flex flex-col p-0",
                  isLead && "md:col-span-2 md:flex-row",
                )}
              >
                <ProjectVisual
                  project={project}
                  className={cn(
                    "h-44 shrink-0",
                    isLead && "md:h-auto md:min-h-72 md:w-2/5",
                  )}
                />
                <div className="flex flex-1 flex-col gap-4 p-5 md:p-7">
                  <h3 className="text-xl font-bold leading-snug tracking-tight md:text-2xl">
                    {t(project.titleKey)}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary-text">
                    {t(project.descKey)}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <TechTag key={tech} name={tech} />
                    ))}
                  </div>
                  <ProjectLinks project={project} />
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <GitHubReposSection />

      <CtaCard
        title={t("projectsPage.cta")}
        description={t("projectsPage.ctaDesc")}
        buttonLabel={t("common.contact")}
      />
    </div>
  );
}
