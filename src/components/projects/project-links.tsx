import { ExternalLink } from "lucide-react";

import { TechIcon } from "@/components/ui/tech-icon";
import type { PortfolioProject } from "@/constants/projects-data";
import { useTranslation } from "@/contexts/locale-context";

/** Source and demo buttons of a project. Renders nothing for closed-source work without a demo. */
function ProjectLinks({ project }: { project: PortfolioProject }) {
  const { t } = useTranslation();
  if (!project.github.length && !project.demo) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {project.github.map((repo) => (
        <a
          key={repo.url}
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-elevated-border bg-elevated px-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary-accent/50"
        >
          <TechIcon iconKey="github" size={16} alt="" />
          {t(repo.labelKey)}
        </a>
      ))}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-brand px-3.5 text-sm font-semibold text-white hover:opacity-90"
        >
          <ExternalLink className="size-4" />
          {t("common.demo")}
        </a>
      )}
    </div>
  );
}

export { ProjectLinks };
