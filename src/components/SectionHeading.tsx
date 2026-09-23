import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  label,
  title,
  intro,
  as: Tag = "h2",
  className,
  tone = "light",
}: {
  label?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      {label && (
        <p className={cn("label mb-6", tone === "dark" ? "text-taupe" : "text-ink-soft")}>{label}</p>
      )}
      <Tag className={Tag === "h1" ? "t-h1" : "t-h2"}>{title}</Tag>
      {intro && (
        <div className={cn("mt-7 max-w-[56ch] text-pretty", tone === "dark" ? "text-sand" : "text-ink-soft")}>{intro}</div>
      )}
    </Reveal>
  );
}
