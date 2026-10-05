"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

export function ProductGallery({ images, title }: { images: ImageAsset[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const current = images[index];

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge image ${index + 1} of ${images.length}: ${title}`}
        className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-ivory img-zoom"
      >
        <Image src={current.src} alt={current.alt} fill priority sizes="(min-width:1024px) 52vw, 100vw" className="object-contain" />
      </button>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={cn("relative block aspect-square w-full overflow-hidden bg-ivory transition-opacity duration-500", i === index ? "opacity-100 ring-1 ring-charcoal ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100")}
              >
                <Image src={img.src} alt="" fill sizes="120px" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && <Lightbox images={images} index={index} onIndex={setIndex} onClose={() => setOpen(false)} />}
    </div>
  );
}
