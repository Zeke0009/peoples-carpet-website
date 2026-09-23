import Link from "next/link";
import type { Category } from "@/types";
import { Frame } from "./Frame";

export function CollectionCard({ category, sizes, ratio = "aspect-[4/5]" }: { category: Category; sizes: string; ratio?: string }) {
  return (
    <Link href={`/collections?category=${category.id}`} className="group block">
      <Frame image={category.image} ratio={ratio} sizes={sizes} />
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="t-h3">{category.title}</h3>
          <p className="mt-2 max-w-[32ch] text-[15px] text-ink-soft">{category.description}</p>
        </div>
        <span className="link-line mt-2 shrink-0 text-xs font-medium uppercase tracking-label">Explore</span>
      </div>
    </Link>
  );
}
