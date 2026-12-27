"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { TechIcon } from "@/components/ui/tech-icon";
import { portfolioProjects } from "@/constants/projects-data";
import { useTranslation } from "@/contexts/locale-context";
import { PostCard } from "./post-card";

function PostGrid({
  onSelectProject,
}: {
  onSelectProject: (id: string) => void;
}) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-2 gap-2 px-4 py-3 sm:grid-cols-3 sm:gap-3 md:px-0">
      {portfolioProjects.map((project) => (
        <button
          key={project.id}
          type="button"
          onClick={() => onSelectProject(project.id)}
          className="w-full cursor-pointer rounded-xl text-left"
        >
          <PostCard project={project} />
        </button>
      ))}
      <Link
        href="/projects"
        className="group flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-elevated-border p-3 text-center text-sm font-semibold transition-colors hover:border-primary-accent/60 hover:text-primary-accent"
      >
        <TechIcon iconKey="github" size={36} alt="" />
        <span className="inline-flex items-center gap-1.5">
          {t("home.projects.viewAll")}
          <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </div>
  );
}

export { PostGrid };
