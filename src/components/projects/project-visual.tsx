import { projectIcons, type PortfolioProject } from "@/constants/projects-data";
import { cn } from "@/lib/utils";

/** Coloured cover of a project: its gradient, a faint grid, and an icon for what the product does. */
function ProjectVisual({
  project,
  className,
}: {
  project: PortfolioProject;
  className?: string;
}) {
  const Icon = projectIcons[project.id];

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-linear-to-br",
        project.gradient,
        className,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff14_1px,transparent_1px),linear-gradient(to_bottom,#ffffff14_1px,transparent_1px)] bg-size-[20px_20px]" />
      <Icon
        aria-hidden
        strokeWidth={1}
        className="absolute -bottom-[12%] -right-[6%] h-4/5 w-auto text-white/15 transition-transform duration-500 group-hover:scale-105"
      />
      <div className="relative flex size-20 items-center justify-center rounded-2xl border border-white/25 bg-black/20 text-white">
        <Icon aria-hidden strokeWidth={1.5} className="size-10" />
      </div>
    </div>
  );
}

export { ProjectVisual };
