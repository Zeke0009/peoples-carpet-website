import Link from "next/link";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="border-t border-charcoal/15 py-16">
        <p className="t-lede max-w-xl">No carpets are listed in this collection yet.</p>
        <p className="mt-4 text-ink-soft">
          New carpets are added regularly. In the meantime,{" "}
          <Link href="/contact" className="link-line text-charcoal">
            tell us what you are looking for
          </Link>
          .
        </p>
      </div>
    );
  }
  return (
    <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:[&>li:nth-child(3n+2)]:mt-24">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
