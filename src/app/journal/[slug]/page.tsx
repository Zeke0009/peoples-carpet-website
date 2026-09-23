import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ImageReveal } from "@/components/ImageReveal";
import { JournalCard } from "@/components/JournalCard";
import { CTASection } from "@/components/CTASection";
import { articles, getArticle } from "@/data/journal";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/journal/${article.slug}`,
    image: article.image.src.endsWith(".svg") ? undefined : article.image.src,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <header className="pb-14 pt-32 md:pb-20 md:pt-44">
        <Container>
          <Breadcrumbs
            className="mb-10 md:mb-14"
            items={[
              { name: "Journal", path: "/journal" },
              { name: article.title, path: `/journal/${article.slug}` },
            ]}
          />
          <p className="label text-ink-soft">{article.category}</p>
          <h1 className="t-h1 mt-6 max-w-[18ch]">{article.title}</h1>
          <p className="t-lede mt-8 max-w-2xl text-ink-soft">{article.excerpt}</p>
        </Container>
      </header>

      <Container>
        <ImageReveal image={article.image} ratio="aspect-[16/8]" sizes="100vw" priority />
      </Container>

      <article className="py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-[64ch]">
            {article.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} className="t-h3 mb-4 mt-14">{b.text}</h2>;
              if (b.type === "quote") return <blockquote key={i} className="my-10 border-l border-charcoal pl-6 font-display text-2xl leading-snug">{b.text}</blockquote>;
              return <p key={i} className="mt-6 font-sans text-[1.0625rem] leading-[1.85] text-charcoal md:text-[1.125rem]">{b.text}</p>;
            })}
          </div>
        </Container>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-charcoal/15 py-20 md:py-28">
          <Container>
            <h2 id="more-title" className="t-h2 mb-14">
              Keep reading
            </h2>
            <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
              {more.map((a) => (
                <li key={a.slug}>
                  <JournalCard article={a} ratio="aspect-[16/10]" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
      <CTASection />
    </>
  );
}
