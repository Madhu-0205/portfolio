import Image from "next/image";
import type { Project } from "@/types/project";

/**
 * Image-led project cover.
 *
 * The supplied artwork is concept illustration, not a product screenshot.
 * The visible label is part of the component so the distinction cannot be
 * lost when the cover is reused on Home, Work, About, or a case study.
 */
export default function ProjectCover({
  project,
  variant = "preview",
  priority = false,
  className = "",
}: {
  project: Project;
  variant?: "preview" | "hero";
  priority?: boolean;
  className?: string;
}) {
  const { coverArt } = project;

  return (
    <div className={`project-cover project-cover--${variant} ${className}`}>
      <Image
        src={coverArt.src}
        alt={coverArt.alt}
        width={coverArt.width}
        height={coverArt.height}
        priority={priority}
        sizes={
          variant === "hero"
            ? "(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1200px"
            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
        }
        className="project-cover-img"
      />
      {variant === "preview" && (
        <span className="project-cover-label">Concept illustration</span>
      )}
    </div>
  );
}
