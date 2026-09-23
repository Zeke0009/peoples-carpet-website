import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "solid" | "light" | "outline" | "outline-light";

const base =
  "inline-flex min-h-12 items-center justify-center px-7 text-xs font-medium uppercase tracking-label transition-colors duration-500 ease-editorial";
const variants: Record<Variant, string> = {
  solid: "bg-charcoal text-ivory hover:bg-ink-soft",
  light: "bg-ivory text-charcoal hover:bg-sand",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory",
  "outline-light": "border border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal",
};

interface Props {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function Button({ href, children, variant = "solid", className, external, ariaLabel }: Props) {
  const cls = cn(base, variants[variant], className);
  const isExternal = external || /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

/** Understated text link with a drawn underline. */
export function TextLink({
  href,
  children,
  className,
  ariaLabel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <Link href={href} aria-label={ariaLabel} className={cn("link-line inline-block text-xs font-medium uppercase tracking-label", className)}>
      {children}
    </Link>
  );
}
