import Link from "next/link";
import type { JournalArticle } from "@/types";
import { Frame } from "./Frame";

export function JournalCard({ article, ratio = "aspect-[3/2]" }: { article: JournalArticle; ratio?: string }) {
  return (
    <Link href={`/journal/${article.slug}`} className="group block">
      <Frame image={article.image} ratio={ratio} sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw" />
      <p className="label mt-6 text-ink-soft">{article.category}</p>
      <h3 className="t-h3 mt-3 max-w-[22ch]">{article.title}</h3>
      <p className="mt-3 max-w-[44ch] text-[15px] text-ink-soft">{article.excerpt}</p>
    </Link>
  );
}
