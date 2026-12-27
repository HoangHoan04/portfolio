import { ProjectVisual } from "@/components/projects/project-visual";
import type { PortfolioProject } from "@/constants/projects-data";
import { useTranslation } from "@/contexts/locale-context";

function PostCard({ project }: { project: PortfolioProject }) {
  const { t } = useTranslation();

  return (
    <div className="group relative aspect-square w-full overflow-hidden rounded-xl border border-elevated-border transition-all duration-300 hover:-translate-y-1 hover:border-primary-accent/40 hover:shadow-lg">
      <ProjectVisual project={project} className="size-full pb-[30%]" />
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/65 to-transparent p-3 pt-10 sm:p-4 sm:pt-14">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white sm:text-base">
          {t(project.titleKey)}
        </h3>
        <p className="mt-1 truncate text-xs text-white/80">
          {project.technologies.join(", ")}
        </p>
      </div>
    </div>
  );
}

export { PostCard };
