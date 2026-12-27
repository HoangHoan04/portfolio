import { TechIcon } from "@/components/ui/tech-icon";

function TechTag({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-elevated-border bg-elevated px-2.5 py-1 text-xs font-medium text-secondary-text">
      <TechIcon name={name} size={14} alt="" />
      {name}
    </span>
  );
}

export { TechTag };
