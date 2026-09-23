"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Category, Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductGrid } from "./ProductGrid";

/** Filters by `?category=` so filtered views can be linked to and work with the back button. */
export function CollectionBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
  const params = useSearchParams();
  const active = categories.find((c) => c.id === params.get("category"));
  const visible = active ? products.filter((p) => p.category === active.id) : products;

  const chip = (isActive: boolean) =>
    cn(
      "inline-flex min-h-11 items-center border px-5 text-xs font-medium uppercase tracking-label transition-colors duration-500",
      isActive ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30 hover:border-charcoal",
    );

  return (
    <>
      <nav aria-label="Filter collections" className="mb-14 flex flex-wrap gap-3">
        <Link href="/collections" scroll={false} aria-current={!active ? "true" : undefined} className={chip(!active)}>
          All
        </Link>
        {categories.map((c) => (
          <Link key={c.id} href={`/collections?category=${c.id}`} scroll={false} aria-current={active?.id === c.id ? "true" : undefined} className={chip(active?.id === c.id)}>
            {c.title}
          </Link>
        ))}
      </nav>
      {active && (
        <p className="t-lede mb-14 max-w-2xl" aria-live="polite">
          {active.description}
        </p>
      )}
      <ProductGrid products={visible} />
    </>
  );
}
