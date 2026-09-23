import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ImageReveal } from "@/components/ImageReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TextLink, Button } from "@/components/Button";
import { HorizontalScroller } from "@/components/HorizontalScroller";
import { CollectionCard } from "@/components/CollectionCard";
import { CraftSection } from "@/components/CraftSection";
import { ProcessSummary } from "@/components/ProcessSection";
import { JournalCard } from "@/components/JournalCard";
import { CTASection } from "@/components/CTASection";
import { categories } from "@/data/collections";
import { processSteps } from "@/data/process";
import { articles } from "@/data/journal";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Peoples Carpet Corporation | Handmade Carpets & Rugs Since 1972",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const specification = ["Size", "Shape", "Colour", "Material", "Construction", "Texture", "Pile", "Application"];

export default function HomePage() {
  return (
    <>
      <Hero image={images.hero} video={images.heroVideo || undefined} />

      {/* Heritage */}
      <section aria-labelledby="heritage-title" className="py-24 md:py-40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <ImageReveal image={images.heritage} ratio="aspect-[5/4]" sizes="(min-width:1024px) 58vw, 100vw" />
            </div>
            <Reveal className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
              <p className="font-display text-[clamp(5.5rem,13vw,10rem)] leading-[1.08]" aria-hidden="true">
                1972
              </p>
              <p className="mt-6 text-sm text-ink-soft">Established in Bhadohi</p>
              <h2 id="heritage-title" className="t-h2 mt-14">
                A carpet-making heritage
              </h2>
              <div className="prose-editorial mt-7 text-ink-soft">
                <p>Since 1972, Peoples Carpet Corporation has been rooted in Bhadohi&rsquo;s long-established carpet-making tradition.</p>
                <p>
                  Our work spans traditional and contemporary carpet constructions, combining skilled craftsmanship with evolving materials, textures and design requirements.
                </p>
              </div>
            </Reveal>
          </div>

          <ul className="mt-24 grid gap-10 border-t border-charcoal/20 pt-10 md:grid-cols-3 md:gap-8">
            {[
              ["Handmade", "Hand-knotted, hand-tufted and hand-woven constructions."],
              ["Craft", "Skilled carpet-making that turns a specification into a finished piece."],
              ["Design", "Pattern, colour, proportion and texture, developed around the space."],
            ].map(([t, d]) => (
              <li key={t}>
                <h3 className="t-h3">{t}</h3>
                <p className="mt-3 max-w-[34ch] text-[15px] text-ink-soft">{d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Collections */}
      <section aria-labelledby="collections-title" className="pb-24 md:pb-40">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading title={<span id="collections-title">Explore our collections</span>} />
            <Reveal>
              <TextLink href="/collections">View all collections</TextLink>
            </Reveal>
          </div>
        </Container>
        <HorizontalScroller label="Collections">
          {categories.map((c) => (
            <div key={c.id} className="w-[78vw] max-w-[440px] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[26vw]">
              <CollectionCard category={c} sizes="(min-width:1280px) 26vw, (min-width:1024px) 30vw, (min-width:640px) 46vw, 78vw" />
            </div>
          ))}
        </HorizontalScroller>
      </section>

      {/* Craftsmanship */}
      <CraftSection label="Hand-knotted" title="Crafted one knot at a time" image={images.storyKnotted} className="bg-sand/60" ratio="aspect-[4/3]">
        <p>
          In a hand-knotted carpet, yarn is tied by hand around the warp threads of a loom. Pattern and pile are built together, row by row.
        </p>
        <p className="!mt-8">
          <TextLink href="/carpet-types">Carpet types</TextLink>
        </p>
      </CraftSection>

      <section aria-labelledby="process-title" className="py-24 md:py-32">
        <Container>
          <Reveal className="mb-14 max-w-2xl">
            <h2 id="process-title" className="t-h2">
              Where craft meets design
            </h2>
          </Reveal>
          <ProcessSummary steps={processSteps} />
          <Reveal className="mt-14">
            <TextLink href="/craft">Read about our craft</TextLink>
          </Reveal>
        </Container>
      </section>

      {/* Material and texture */}
      <section aria-labelledby="material-title" className="relative">
        <ImageReveal image={images.materialEditorial} ratio="h-[80svh] min-h-[520px]" sizes="100vw" />
        <div className="absolute inset-x-0 bottom-0">
          <Container className="pb-0">
            <Reveal className="max-w-lg bg-ivory p-8 md:p-12">
              <h2 id="material-title" className="t-h2">
                Material and texture
              </h2>
              <p className="mt-6 text-ink-soft">
                Fibre, yarn, pile height and finish decide how a carpet looks, feels and catches the light. Every project begins with a conversation about material.
              </p>
              <p className="mt-8">
                <TextLink href="/craft">Explore the craft</TextLink>
              </p>
            </Reveal>
          </Container>
        </div>
      </section>

      {/* Custom */}
      <section aria-labelledby="custom-title" className="bg-charcoal py-24 text-ivory md:py-40">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <ImageReveal image={images.customEditorial} ratio="aspect-[4/5]" sizes="(min-width:1024px) 40vw, 100vw" />
            </div>
            <Reveal className="lg:col-span-6 lg:col-start-7">
              <h2 id="custom-title" className="t-h2">
                Made around your vision
              </h2>
              <p className="mt-7 max-w-[52ch] text-sand">
                Every project has its own requirements. Our custom carpet capabilities allow designers, architects, buyers and clients to develop carpets around specific dimensions, materials, colours, patterns, constructions and textures.
              </p>
              <ul className="mt-12 grid grid-cols-2 gap-x-8 border-t border-ivory/20">
                {specification.map((s) => (
                  <li key={s} className="border-b border-ivory/20 py-4 font-display text-2xl">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-12">
                <Button href="/custom" variant="light">
                  Start a custom project
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Projects */}
      <section aria-labelledby="projects-title" className="py-24 md:py-40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <Reveal className="lg:col-span-4">
              <h2 id="projects-title" className="t-h2">
                Selected projects
              </h2>
              <p className="mt-7 text-ink-soft">Project information coming soon.</p>
              <p className="mt-8">
                <TextLink href="/projects">Project categories</TextLink>
              </p>
            </Reveal>
            <div className="lg:col-span-7 lg:col-start-6">
              <ImageReveal image={images.projects["custom-projects"]} ratio="aspect-[16/11]" sizes="(min-width:1024px) 58vw, 100vw" />
            </div>
          </div>
        </Container>
      </section>

      {/* Origin */}
      <section aria-labelledby="origin-title" className="overflow-hidden bg-sand/60 py-24 md:py-40">
        <Container>
          <Reveal>
            <p id="origin-title" className="font-display text-[clamp(4.5rem,18vw,15rem)] leading-[0.85]">
              Bhadohi
            </p>
          </Reveal>
          <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <p className="t-lede">Uttar Pradesh, India</p>
              <div className="prose-editorial mt-8 text-ink-soft">
                <p>Bhadohi is one of India&rsquo;s important carpet-producing regions. Peoples Carpet Corporation has been associated with carpet manufacturing here since 1972, and continues to operate from Bhadohi today.</p>
              </div>
              <p className="mt-8">
                <TextLink href="/about">About the company</TextLink>
              </p>
            </Reveal>
            <div className="lg:col-span-7 lg:col-start-6">
              <ImageReveal image={images.origin} ratio="aspect-[4/3]" sizes="(min-width:1024px) 58vw, 100vw" />
            </div>
          </div>
        </Container>
      </section>

      {/* Journal */}
      <section aria-labelledby="journal-title" className="py-24 md:py-40">
        <Container>
          <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading title={<span id="journal-title">From the journal</span>} />
            <Reveal>
              <TextLink href="/journal">All articles</TextLink>
            </Reveal>
          </div>
          <ul className="grid gap-x-8 gap-y-16 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <li key={a.slug}>
                <JournalCard article={a} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
