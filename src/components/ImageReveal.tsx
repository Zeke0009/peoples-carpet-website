"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

/** A large image that opens from the top as it enters the viewport, with a slight settle in scale. */
export function ImageReveal({
  image,
  ratio = "aspect-[4/5]",
  sizes,
  priority,
  className,
}: {
  image: ImageAsset;
  ratio?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-reveal
      className={cn("relative overflow-hidden bg-ivory", ratio, className)}
      initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </motion.div>
    </motion.div>
  );
}
