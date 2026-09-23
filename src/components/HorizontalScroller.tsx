"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Full-bleed, snap-scrolling row with previous/next controls. Each child should set its own width and `snap-start shrink-0`. */
export function HorizontalScroller({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };
  return (
    <div>
      <div className="mx-auto mb-8 flex max-w-page justify-end gap-2 px-5 sm:px-8 lg:px-14">
        <button type="button" onClick={() => scrollByPage(-1)} aria-label={`Scroll ${label} back`} className="flex h-12 w-12 items-center justify-center border border-charcoal/30 transition-colors duration-500 hover:bg-charcoal hover:text-ivory">
          <ChevronLeft size={20} strokeWidth={1.25} />
        </button>
        <button type="button" onClick={() => scrollByPage(1)} aria-label={`Scroll ${label} forward`} className="flex h-12 w-12 items-center justify-center border border-charcoal/30 transition-colors duration-500 hover:bg-charcoal hover:text-ivory">
          <ChevronRight size={20} strokeWidth={1.25} />
        </button>
      </div>
      <div ref={ref} role="region" aria-label={label} tabIndex={0} className="scroller-pad no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 md:gap-8">
        {children}
      </div>
    </div>
  );
}
