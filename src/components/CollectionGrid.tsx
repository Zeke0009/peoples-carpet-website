import type { Category } from "@/types";
import { CollectionCard } from "./CollectionCard";

/** Category grid with an editorial stagger on large screens. */
export function CollectionGrid({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:[&>li:nth-child(3n+2)]:mt-24">
      {categories.map((c) => (
        <li key={c.id}>
          <CollectionCard category={c} sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 92vw" />
        </li>
      ))}
    </ul>
  );
}
