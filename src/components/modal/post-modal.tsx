"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { ProjectLinks } from "@/components/projects/project-links";
import { ProjectVisual } from "@/components/projects/project-visual";
import { TechTag } from "@/components/projects/tech-tag";
import { Z_INDEX } from "@/constants/profile";
import { portfolioProjects } from "@/constants/projects-data";
import { useTranslation } from "@/contexts/locale-context";

function PostDetailContent({ id }: { id: string }) {
  const { t } = useTranslation();
  const project = portfolioProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="py-20 text-center text-secondary-text">
        {t("projectsPage.notFound")}
      </div>
    );
  }

  return (
    <div className="group overflow-hidden rounded-2xl border border-elevated-border bg-elevated md:flex">
      <ProjectVisual
        project={project}
        className="h-44 w-full shrink-0 md:h-auto md:min-h-96 md:w-2/5"
      />
      <div className="flex flex-1 flex-col gap-5 p-5 md:p-8">
        <h1 className="text-2xl font-bold leading-snug">
          {t(project.titleKey)}
        </h1>
        <p className="leading-relaxed text-secondary-text">
          {t(project.descKey)}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <TechTag key={tech} name={tech} />
          ))}
        </div>
        <ProjectLinks project={project} />
        <Link
          href="/projects"
          className="mt-auto self-start text-sm font-semibold text-primary-accent hover:underline"
        >
          {t("home.projects.viewAll")}
        </Link>
      </div>
    </div>
  );
}

function PostModal({ id, onClose }: { id: string; onClose: () => void }) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // A native modal dialog brings the focus trap, Escape and the inert page behind it.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={t("projectsPage.featured")}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{ zIndex: Z_INDEX.modal }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-2xl bg-transparent text-foreground backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-3 top-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
        aria-label={t("common.close")}
      >
        <X className="size-5" />
      </button>
      <PostDetailContent id={id} />
    </dialog>
  );
}

export { PostDetailContent, PostModal };
