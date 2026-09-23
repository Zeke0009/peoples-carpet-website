import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ImageReveal } from "@/components/ImageReveal";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { carpetTypes } from "@/data/carpetTypes";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Carpet Types",
  description:
    "Understand hand-knotted, hand-tufted, hand-woven, hand loom, Tibetan, tufted, decorative and shaggy or textured carpets: how each is made and where each works best.",
  path: "/carpet-types",
});

export default function CarpetTypesPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Collections", path: "/collections" },
          { name: "Carpet types", path: "/carpet-types" },
        ]}
        title="Carpet types"
        intro={<p>Different constructions create different surfaces. Here is how each is made, and where it tends to work best.</p>}
      />

      {carpetTypes.map((t, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={t.id} id={t.id} aria-labelledby={`${t.id}-title`} className="scroll-mt-24 border-t border-charcoal/15 py-20 md:py-28">
            <Container>
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <div className={cn("lg:row-start-1", flip ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-6 lg:col-start-1")}>
                  <ImageReveal image={t.image} ratio="aspect-[4/3]" sizes="(min-width:1024px) 48vw, 100vw" />
                </div>
                <Reveal className={cn("lg:row-start-1", flip ? "lg:col-span-5 lg:col-start-1" : "lg:col-span-5 lg:col-start-8")}>
                  <h2 id={`${t.id}-title`} className="t-h2">
                    {t.name}
                  </h2>
                  <p className="t-lede mt-6">{t.summary}</p>
                  <p className="mt-6 text-ink-soft">{t.construction}</p>
                  <dl className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15 text-[15px]">
                    {[
                      ["Design characteristics", t.characteristics],
                      ["Material possibilities", t.materials],
                      ["Application examples", t.applications],
                    ].map(([k, v]) => (
                      <div key={k} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                        <dt className="text-ink-soft">{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {t.category && (
                    <p className="mt-8">
                      <TextLink href={`/collections?category=${t.category}`}>View the collection</TextLink>
                    </p>
                  )}
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      <CTASection title="Not sure which construction suits your project?" text="Describe the space and the look you are after, and we will help you choose." />
    </>
  );
}
