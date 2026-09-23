"use client";

import { useState } from "react";
import type { JournalArticle } from "@/types";
import { cn } from "@/lib/utils";
import { JournalCard } from "./JournalCard";

/** Category filter for the journal. Only categories that have articles are offered. */
export function JournalBrowser({ articles }: { articles: JournalArticle[] }) {
  const [active, setActive] = useState<string>("All");
  const categories = Array.from(new Set(articles.map((a) => a.category)));
  const visible = active === "All" ? articles : articles.filter((a) => a.category === active);

  return (
    <>
      <div role="group" aria-label="Filter articles by category" className="mb-14 flex flex-wrap gap-3">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={cn(
              "inline-flex min-h-11 items-center border px-5 text-xs font-medium uppercase tracking-label transition-colors duration-500",
              active === c ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30 hover:border-charcoal",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((a) => (
          <li key={a.slug}>
            <JournalCard article={a} />
          </li>
        ))}
      </ul>
    </>
  );
}
