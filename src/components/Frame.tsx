import Image from "next/image";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Responsive image inside a fixed-ratio frame. Pass a Tailwind aspect class in `ratio`.
 * `sizes` should describe the rendered width so the browser downloads the right file.
 */
export function Frame({
  image,
  ratio = "aspect-[4/5]",
  sizes,
  priority,
  className,
  zoom = true,
  position = "object-center",
}: {
  image: ImageAsset;
  ratio?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  zoom?: boolean;
  position?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-ivory", ratio, zoom && "img-zoom", className)}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className={cn("object-contain", position)} />
    </div>
  );
}
