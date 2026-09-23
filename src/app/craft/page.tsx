import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProcessStory } from "@/components/ProcessSection";
import { Frame } from "@/components/Frame";
import { ImageReveal } from "@/components/ImageReveal";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { processSteps } from "@/data/process";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Craft & Manufacturing",
  description:
    "From material and design to construction, craft and finishing: how Peoples Carpet Corporation brings a handmade carpet from specification to finished piece.",
  path: "/craft",
});

export default function CraftPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Craft", path: "/craft" }]}
        title="Where craft meets design"
        intro={<p>Every carpet moves through five stages: material, design, construction, craft and finishing.</p>}
      />

      <ProcessStory steps={processSteps} />

      <section aria-labelledby="details-title" className="border-t border-charcoal/15 py-24 md:py-36">
        <Container>
          <Reveal className="mb-14 max-w-2xl">
            <h2 id="details-title" className="t-h2">
              In detail
            </h2>
            <p className="mt-6 text-ink-soft">Texture, knot, loop, weave, fringe and pile: the details that give a carpet its character.</p>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-8">
            {images.details.map((d) => (
              <li key={d.key}>
                <Frame image={d.image} ratio="aspect-square" sizes="(min-width:768px) 30vw, 46vw" />
                <p className="mt-4 text-[15px]">{d.key}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-label="Artisans at work" className="pb-24 md:pb-36">
        <Container>
          <ImageReveal image={images.artisan} ratio="aspect-[16/8]" sizes="100vw" />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
