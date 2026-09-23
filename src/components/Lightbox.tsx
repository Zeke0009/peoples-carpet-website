"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ImageAsset } from "@/types";

export function Lightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: ImageAsset[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const go = (d: number) => onIndex((index + d + count) % count);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && count > 1) go(-1);
      else if (e.key === "ArrowRight" && count > 1) go(1);
      else if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button:not([disabled])");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, count]);

  const img = images[index];
  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Image gallery" className="fixed inset-0 z-[60] bg-charcoal/95 text-ivory">
      <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close gallery" className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center">
        <X size={26} strokeWidth={1.25} />
      </button>
      <div className="absolute inset-x-4 bottom-16 top-16 sm:inset-x-16" onClick={onClose}>
        <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" />
      </div>
      {count > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center sm:left-4">
            <ChevronLeft size={30} strokeWidth={1.25} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center sm:right-4">
            <ChevronRight size={30} strokeWidth={1.25} />
          </button>
        </>
      )}
      <p className="absolute inset-x-0 bottom-5 text-center text-[13px] text-sand" aria-live="polite">
        {index + 1} / {count}
      </p>
    </div>
  );
}
