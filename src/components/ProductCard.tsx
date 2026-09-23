import Link from "next/link";
import type { Product } from "@/types";
import { Frame } from "./Frame";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/collections/${product.slug}`} className="group block">
      <div className="relative">
        <Frame image={product.images[0]} sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw" />
        {product.placeholder && (
          <span className="absolute left-3 top-3 bg-ivory px-2.5 py-1 text-[11px] font-medium uppercase tracking-label">Sample</span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="t-h3">{product.title}</h3>
          <p className="mt-1.5 text-[15px] text-ink-soft">
            {product.construction}
            {product.colour ? `, ${product.colour.toLowerCase()}` : ""}
          </p>
        </div>
        <span className="link-line mt-2 shrink-0 text-xs font-medium uppercase tracking-label">View</span>
      </div>
    </Link>
  );
}
