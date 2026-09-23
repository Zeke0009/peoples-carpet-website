import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard, ProjectCategoryCard } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";
import { projectCategories, projects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projects",
  description: "Residential, hospitality, commercial, interior design and custom carpet projects by Peoples Carpet Corporation.",
  path: "/projects",
});

export default function ProjectsPage() {
  const hasProjects = projects.length > 0;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Projects", path: "/projects" }]}
        title="Projects"
        intro={<p>{hasProjects ? "A selection of projects." : "Project information coming soon."}</p>}
      />
      <section className="pb-24 md:pb-40">
        <Container>
          {hasProjects ? (
            <ul className="grid gap-x-8 gap-y-20 lg:grid-cols-2 lg:[&>li:nth-child(even)]:mt-24">
              {projects.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid gap-x-8 gap-y-20 lg:grid-cols-2 lg:[&>li:nth-child(even)]:mt-24">
              {projectCategories.map((c) => (
                <li key={c.id}>
                  <ProjectCategoryCard category={c} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
      <CTASection title="Planning a project?" text="Tell us about the space, the timeline and the look you are after." />
    </>
  );
}
