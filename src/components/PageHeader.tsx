import { Container } from "./Container";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Reveal } from "./Reveal";

/** Opening block for every inner page. Clears the fixed navigation. */
export function PageHeader({
  title,
  intro,
  crumbs,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <header className="pb-16 pt-32 md:pb-24 md:pt-44">
      <Container>
        <Breadcrumbs items={crumbs} className="mb-10 md:mb-14" />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <h1 className="t-h1">{title}</h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <div className="text-pretty text-ink-soft">{intro}</div>
            </Reveal>
          )}
        </div>
        {children}
      </Container>
    </header>
  );
}
