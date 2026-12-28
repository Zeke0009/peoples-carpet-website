import Image from "next/image";
import type { ImageAsset } from "@/types";
import { site } from "@/data/site";
import { Container } from "./Container";
import { Button } from "./Button";

/**
 * Full-screen opening. Pure CSS motion (no JavaScript needed), so the headline is visible immediately.
 * Optional video: set `images.heroVideo` in src/data/images.ts. The image remains the poster/fallback.
 */
export function Hero({ image, video }: { image: ImageAsset; video?: string }) {
  const lines = ["Handmade carpets", "Crafted in Bhadohi", "Since 1972"];
  return (
    <section aria-label="Introduction" className="relative isolate flex h-[100svh] min-h-[640px] items-end overflow-hidden bg-charcoal text-ivory">
      <div className="hero-settle absolute inset-0 -z-20">
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover object-bottom" />
        {video && (
          <video className="hero-video absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster={image.src} aria-hidden="true">
            <source src={video} />
          </video>
        )}
      </div>
      {/* Flat scrim keeps the type legible without altering the carpet's colour beyond a light dim. */}
      <div className="absolute inset-0 -z-10 bg-charcoal/65" aria-hidden="true" />

      <Container className="pb-24 pt-32 md:pb-28">
        <h1 className="t-hero max-w-[16ch] md:max-w-none">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span data-reveal className={`rise ${i === 2 ? "text-sand" : ""}`} style={{ ["--d" as string]: `${0.2 + i * 0.14}s` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="fade-in mt-8 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between" style={{ ["--d" as string]: "0.9s" }}>
          <p className="max-w-md text-pretty text-base text-ivory/90 md:text-lg">
            Handmade carpets and rugs shaped by craftsmanship, material and design.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/collections" variant="light">
              Explore collection
            </Button>
            <Button href="/custom" variant="outline-light">
              Start a project
            </Button>
          </div>
        </div>

        <div className="fade-in mt-10 hidden items-center justify-between border-t border-ivory/25 pt-5 text-[13px] text-ivory/85 md:flex" style={{ ["--d" as string]: "1.1s" }}>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:gap-x-8">
            {[
              { label: "Hand-knotted" },
              { label: "Hand-tufted" },
              { label: "Hand-woven" },
              { label: "Hand loom", wide: true },
              { label: "Tibetan", wide: true },
              { label: "Persian", wide: true },
              { label: "Custom" },
            ].map((t) => (
              <li key={t.label} className={t.wide ? "hidden xl:block" : undefined}>
                {t.label}
              </li>
            ))}
          </ul>
          <p>
            Bhadohi, Uttar Pradesh, India
            <span className="mx-4 inline-block h-3 w-px bg-ivory/40 align-middle" aria-hidden="true" />
            <a href={site.phoneHref} className="link-line">
              {site.phone}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
