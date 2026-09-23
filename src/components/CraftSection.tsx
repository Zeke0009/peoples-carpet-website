import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { ImageReveal } from "./ImageReveal";
import { Reveal } from "./Reveal";

/** Image-to-text editorial block. `reverse` puts the text on the left. */
export function CraftSection({
  label,
  title,
  children,
  image,
  reverse,
  ratio = "aspect-[4/3]",
  className,
  tone = "light",
}: {
  label?: string;
  title: React.ReactNode;
  children: React.ReactNode;
  image: ImageAsset;
  reverse?: boolean;
  ratio?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <section className={cn("py-24 md:py-36", tone === "dark" && "bg-charcoal text-ivory", className)}>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className={cn("lg:row-start-1", reverse ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7 lg:col-start-1")}>
            <ImageReveal image={image} ratio={ratio} sizes="(min-width:1024px) 58vw, 100vw" />
          </div>
          <Reveal className={cn("lg:row-start-1", reverse ? "lg:col-span-4 lg:col-start-1" : "lg:col-span-4 lg:col-start-9")}>
            {label && <p className={cn("label mb-6", tone === "dark" ? "text-taupe" : "text-ink-soft")}>{label}</p>}
            <h2 className="t-h2">{title}</h2>
            <div className={cn("prose-editorial mt-7", tone === "dark" ? "text-sand" : "text-ink-soft")}>{children}</div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
