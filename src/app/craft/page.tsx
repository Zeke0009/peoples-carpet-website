import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ProcessStory } from "@/components/ProcessSection";
import { Frame } from "@/components/Frame";
import { CTASection } from "@/components/CTASection";
import { processSteps } from "@/data/process";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import type { ImageAsset } from "@/types";

export const metadata = buildMetadata({
  title: "Craft & Manufacturing",
  description:
    "From material and design to construction, craft and finishing: how Peoples Carpet Corporation brings a handmade carpet from specification to finished piece.",
  path: "/craft",
});

// Three square photos, edited in src/data/images.ts (the `artisans` list).
const artisans: { caption?: string; image: ImageAsset }[] = [...images.artisans];

export default function CraftPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Craft", path: "/craft" }]}
        title="Where craft meets design"
        intro={<p>Every carpet moves through five stages: material, design, construction, craft and finishing.</p>}
      />

      <ProcessStory steps={processSteps} />

      <section aria-label="Artisans at work" className="border-t border-charcoal/15 py-24 md:py-36">
        <Container>
          <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-3 md:gap-x-8">
            {artisans.map((a) => (
              <li key={a.image.src}>
                <Frame image={a.image} ratio="aspect-square" sizes="(min-width:768px) 30vw, 100vw" />
                {a.caption && <p className="mt-4 text-[15px]">{a.caption}</p>}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection />
    </>
  );
}