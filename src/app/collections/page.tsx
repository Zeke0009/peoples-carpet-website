import { Suspense } from "react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { TextLink } from "@/components/Button";
import { CollectionBrowser } from "@/components/CollectionBrowser";
import { ProductGrid } from "@/components/ProductGrid";
import { CTASection } from "@/components/CTASection";
import { categories } from "@/data/collections";
import { products } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Collections",
  description:
    "Explore handmade carpets and rugs from Peoples Carpet Corporation: hand-knotted, hand-tufted, hand-woven, hand loom, Tibetan, decorative, Persian-inspired and shaggy or textured collections.",
  path: "/collections",
});

const sorted = [...products].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

export default function CollectionsPage() {
  const hasSamples = products.some((p) => p.placeholder);
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Collections", path: "/collections" }]}
        title="Collections"
        intro={
          <>
            <p>Handmade carpets and rugs across traditional and contemporary constructions.</p>
            <p className="mt-5">
              <TextLink href="/carpet-types">Understand the constructions</TextLink>
            </p>
          </>
        }
      />
      <section className="pb-24 md:pb-40">
        <Container>
          {hasSamples && (
            <p className="mb-10 border border-charcoal/20 px-5 py-4 text-sm text-ink-soft" role="note">
              Placeholder content: the carpets below are sample entries used to review the layout. Replace them in <code>src/data/products.ts</code> before launch.
            </p>
          )}
          <Suspense fallback={<ProductGrid products={sorted} />}>
            <CollectionBrowser products={sorted} categories={categories} />
          </Suspense>
        </Container>
      </section>
      <CTASection title="Looking for something specific?" text="If the carpet you have in mind is not listed, we can develop it around your dimensions, colours, materials and construction." />
    </>
  );
}
