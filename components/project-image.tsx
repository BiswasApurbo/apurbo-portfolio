import { Brain, Layers3 } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

/** Project screenshot, or a placeholder (icon and title) when there is none. */
export default function ProjectImage({
  project,
  compact = false,
  className,
}: {
  project: Project;
  /** Small thumbnails: smaller icon and text in the placeholder. */
  compact?: boolean;
  className?: string;
}) {
  if (project.img) {
    return <img src={project.img} alt={project.title} className={className} />;
  }

  const Icon = project.domain === "Medical Imaging" ? Brain : Layers3;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex flex-col items-center justify-center bg-slate-100 text-center text-slate-700",
        compact ? "gap-1 p-1" : "gap-4 p-6",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex rounded-lg bg-slate-950 text-white",
          compact ? "p-1.5" : "p-3"
        )}
      >
        <Icon size={compact ? 16 : 28} />
      </div>
      <span
        className={cn(
          "font-semibold",
          compact ? "text-[10px] leading-tight" : "text-sm"
        )}
      >
        {project.title}
      </span>
    </div>
  );
}
