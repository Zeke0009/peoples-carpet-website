import Image from "next/image";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ImageReveal } from "@/components/ImageReveal";
import { Reveal } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { images } from "@/data/images";
import {
  commitments,
  exportCountries,
  founder,
  materialList,
  mission,
  missionText,
  productRange,
  registrations,
  stats,
  team,
  teamExperience,
} from "@/data/about";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Founded in 1972, Peoples Carpet Corporation is a privately owned carpet manufacturer and exporter based in Bhadohi, Uttar Pradesh, working across hand-knotted, hand-tufted and hand-woven carpets.",
  path: "/about",
});

const facts = [
  ["Our legacy", "1972"],
  ["Our home", "Bhadohi, India"],
  ["Our craft", "Handmade carpets"],
  ["Our reach", "International export"],
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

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

      {/* Intro: image on the left, story on the right */}
      <section className="pb-24 md:pb-40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <ImageReveal image={images.heritage} ratio="aspect-[4/5]" sizes="(min-width:1024px) 48vw, 100vw" priority />
            </div>
            <Reveal className="lg:col-span-5 lg:col-start-8 lg:self-center">
              <p className="t-lede font-semibold">
                Founded in 1972 by {founder}, Peoples Carpet Corporation is a privately owned carpet manufacturer and exporter based in Bhadohi, Uttar Pradesh.
              </p>
              <div className="mt-8 space-y-5 text-ink-soft">
                <p>
                  Rooted in the region&rsquo;s carpet-making heritage, the company works across traditional and contemporary carpet constructions, including hand-knotted, hand-tufted and hand-woven carpets.
                </p>
                <p>Our capabilities extend across decorative rugs, Persian-inspired designs, textured carpets and custom-made floor coverings.</p>
                <p>We work with buyers, designers and interior professionals to develop carpets around individual project requirements.</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* At a glance */}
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

      {/* Mission */}
      <section aria-labelledby="mission-title" className="bg-charcoal py-24 text-ivory md:py-36">
        <Container>
          <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <p className="label text-taupe lg:col-span-3">Our mission</p>
            <div className="lg:col-span-8">
              <h2 id="mission-title" className="t-h2 max-w-[22ch]">
                {mission}
              </h2>
              <p className="mt-8 max-w-[56ch] text-sand">{missionText}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* In numbers */}
      <section aria-labelledby="numbers-title" className="py-24 md:py-36">
        <Container>
          <Reveal className="mb-14 max-w-2xl">
            <h2 id="numbers-title" className="t-h2">
              In numbers
            </h2>
          </Reveal>
          <Reveal>
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label} className="border-t border-charcoal/25 pt-6">
                  <p className="font-display text-[clamp(2.5rem,4vw,3.5rem)] leading-none">{s.value}</p>
                  <p className="mt-4 text-ink-soft">{s.label}</p>
                  {s.note && <p className="mt-2 text-[13px] text-ink-soft">{s.note}</p>}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Exporting to */}
      <section aria-labelledby="export-title" className="border-t border-charcoal/15 py-24 md:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <h2 id="export-title" className="t-h2">
                Exporting to
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
                {exportCountries.map((c) => (
                  <li key={c} className="border-b border-charcoal/15 py-4 font-display text-2xl">
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Products and materials */}
      <section aria-labelledby="range-title" className="bg-sand/60 py-24 md:py-36">
        <Container>
          <Reveal className="mb-14 max-w-2xl">
            <h2 id="range-title" className="t-h2">
              Products and materials
            </h2>
          </Reveal>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <h3 className="label text-ink-soft">Products</h3>
              <ul className="mt-6">
                {productRange.map((p) => (
                  <li key={p} className="border-t border-charcoal/20 py-3">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <h3 className="label text-ink-soft">Materials</h3>
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {materialList.map((m) => (
                  <li key={m} className="border-t border-charcoal/20 py-3">
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Commitments */}
      <section aria-labelledby="commit-title" className="py-24 md:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <h2 id="commit-title" className="t-h2">
                Our commitments
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <div className="space-y-5 text-ink-soft">
                {commitments.map((c) => (
                  <p key={c}>{c}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Management team */}
      <section aria-labelledby="team-title" className="bg-sand/60 py-24 md:py-36">
        <Container>
          <Reveal className="mb-14 max-w-2xl">
            <h2 id="team-title" className="t-h2">
              Management team
            </h2>
            <p className="mt-6 text-ink-soft">{teamExperience}</p>
          </Reveal>
          <Reveal>
            <ul className="grid max-w-4xl gap-x-8 gap-y-14 sm:grid-cols-3">
              {team.map((m) => (
                <li key={m.name}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                    {m.photo ? (
                      <Image src={m.photo} alt={m.name} fill sizes="(min-width:1024px) 280px, 60vw" className="object-cover object-top" />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center font-display text-5xl text-ink-soft">{initials(m.name)}</span>
                    )}
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium leading-tight">{m.name}</h3>
                  <p className="mt-1 text-[15px] text-ink-soft">{m.role}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Registrations */}
      <section aria-labelledby="reg-title" className="py-24 md:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-4">
              <h2 id="reg-title" className="t-h2">
                Registrations
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <dl>
                {registrations.map((r) => (
                  <div key={r.label} className="grid gap-1 border-t border-charcoal/15 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                    <dt className="text-ink-soft">{r.label}</dt>
                    <dd className="font-medium tabular-nums">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Who can enquire */}
      <section className="border-t border-charcoal/15 py-24 md:py-36" aria-labelledby="enquire-title">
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
