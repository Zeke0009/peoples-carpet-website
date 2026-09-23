import type { Project, ProjectCategory } from "@/types";
import { Frame } from "./Frame";

/** A real, verified project. Only rendered once projects exist in src/data/projects.ts. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group">
      <Frame image={project.image} ratio="aspect-[16/11]" sizes="(min-width:1024px) 50vw, 100vw" />
      <div className="mt-6 max-w-xl">
        <p className="label text-ink-soft">
          {project.category}
          {project.location ? `, ${project.location}` : ""}
        </p>
        <h3 className="t-h3 mt-3">{project.title}</h3>
        <p className="mt-3 text-ink-soft">{project.summary}</p>
      </div>
    </article>
  );
}

/** Shown while no verified project information exists. */
export function ProjectCategoryCard({ category, ratio = "aspect-[16/11]" }: { category: ProjectCategory; ratio?: string }) {
  return (
    <article>
      <Frame image={category.image} ratio={ratio} sizes="(min-width:1024px) 50vw, 100vw" zoom={false} />
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className="t-h3">{category.title}</h3>
        <p className="text-[15px] text-ink-soft">Project information coming soon.</p>
      </div>
    </article>
  );
}
