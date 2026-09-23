import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ImageReveal } from "@/components/ImageReveal";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Founded in 1972, Peoples Carpet Corporation is a carpet manufacturer and exporter based in Bhadohi, Uttar Pradesh, working across hand-knotted, hand-tufted and hand-woven carpets.",
  path: "/about",
});

const facts = [
  ["Our legacy", "1972"],
  ["Our home", "Bhadohi, India"],
  ["Our craft", "Handmade carpets"],
  ["Our reach", "International export"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "About", path: "/about" }]}
        title={
          <>
            Rooted in Bhadohi.
            <br />
            Connected to the world.
          </>
        }
      />

      <section className="pb-24 md:pb-40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <ImageReveal image={images.heritage} ratio="aspect-[4/5]" sizes="(min-width:1024px) 48vw, 100vw" priority />
            </div>
            <Reveal className="lg:col-span-5 lg:col-start-8 lg:self-center">
              <div className="prose-editorial space-y-0">
                <p className="t-lede !mt-0 mb-8 font-semibold md:mb-10">
                  Founded in 1972, Peoples Carpet Corporation is a carpet manufacturer and exporter based in Bhadohi, Uttar Pradesh.
                </p>
                <p className="text-ink-soft">
                  Rooted in the region&rsquo;s carpet-making heritage, the company works across traditional and contemporary carpet constructions, including hand-knotted, hand-tufted and hand-woven carpets.
                </p>
                <p className="text-ink-soft">
                  Our capabilities extend across decorative rugs, Persian-inspired designs, textured carpets and custom-made floor coverings.
                </p>
                <p className="text-ink-soft">
                  We work with buyers, designers and interior professionals to develop carpets around individual project requirements.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-label="Company at a glance" className="border-y border-charcoal/15 py-16 md:py-24">
        <Container>
          <dl className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <Reveal key={k}>
                <dt className="label text-ink-soft">{k}</dt>
                <dd className="mt-4 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-tight">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-24 md:py-36" aria-labelledby="enquire-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <h2 id="enquire-title" className="t-h2">
                Who can enquire
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <p className="text-ink-soft">
                Enquiries are welcome from interior designers, architects, hospitality groups, developers, retailers, distributors, procurement teams and residential clients. Tell us about the space, the collection or the sourcing requirement, and we will take it from there.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
