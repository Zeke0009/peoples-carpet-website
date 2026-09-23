import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  path: string;
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={cn("text-[13px] text-ink-soft", className)}>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-3">
              {last ? (
                <span aria-current="page" className="text-charcoal">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className="link-line">
                    {c.name}
                  </Link>
                  <span aria-hidden="true" className="h-px w-4 bg-charcoal/30" />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </nav>
  );
}
