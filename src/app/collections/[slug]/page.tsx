import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductGrid } from "@/components/ProductGrid";
import { MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { categoryById } from "@/data/collections";
import { getProduct, products } from "@/data/products";
import { whatsappUrl, emailUrl } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return buildMetadata({
    title: product.title,
    description: `${product.title}: ${product.construction.toLowerCase()} carpet from Peoples Carpet Corporation. Enquire by WhatsApp or email, or develop a custom version.`,
    path: `/collections/${product.slug}`,
    image: product.images[0]?.src.endsWith(".svg") ? undefined : product.images[0]?.src,
    noindex: product.placeholder,
  });
}

const onRequest = "On request";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = categoryById(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  const details: [string, React.ReactNode][] = [
    ["Construction", product.construction],
    ["Material", product.material ?? onRequest],
    ["Colour", product.colour ?? onRequest],
    ["Dimensions", product.size ?? onRequest],
    ["Pile", product.pile ?? onRequest],
    ["Available sizes", product.availableSizes?.length ? product.availableSizes.join(", ") : "Available on request"],
    ["Customisation", "Size, colour, material and construction can be developed around a project brief."],
  ];

  return (
    <>
      <div className="pb-8 pt-32 md:pt-40">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Collections", path: "/collections" },
              { name: product.title, path: `/collections/${product.slug}` },
            ]}
          />
        </Container>
      </div>

      <section className="pb-24 md:pb-36">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ProductGallery images={product.images} title={product.title} />
            </div>
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                {category && (
                  <p className="label text-ink-soft">
                    <Link href={`/collections?category=${category.id}`} className="link-line">
                      {category.title}
                    </Link>
                  </p>
                )}
                <h1 className="t-h2 mt-5">{product.title}</h1>
                {product.placeholder && <p className="mt-4 text-sm text-ink-soft">Sample record. Replace with real carpet details.</p>}
                <p className="mt-7 text-ink-soft">{product.description}</p>

                <dl className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15 text-[15px]">
                  {details.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3.5">
                      <dt className="text-ink-soft">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <Button href={whatsappUrl(`Hello, I would like more information about ${product.title}.`)} className="gap-3">
                    <MessageCircle size={18} strokeWidth={1.25} aria-hidden="true" />
                    WhatsApp
                  </Button>
                  <Button href={emailUrl(`Enquiry: ${product.title}`, `Hello,\n\nI would like more information about ${product.title}.\n\n`)} variant="outline" className="gap-3">
                    <Mail size={18} strokeWidth={1.25} aria-hidden="true" />
                    Email
                  </Button>
                  <Button href="/custom" variant="outline">
                    Make it custom
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="border-t border-charcoal/15 py-20 md:py-28" aria-labelledby="related-title">
          <Container>
            <h2 id="related-title" className="t-h2 mb-14">
              More from this collection
            </h2>
            <ProductGrid products={related} />
          </Container>
        </section>
      )}
    </>
  );
}
