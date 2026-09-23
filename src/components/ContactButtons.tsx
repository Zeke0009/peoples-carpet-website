import { Mail, MessageCircle } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * The site's one "get in touch" button style: an icon, a small caption, and a bold value —
 * dark filled for WhatsApp, outlined for email. Reused everywhere a WhatsApp/email pair
 * appears (Contact page, CTA banners, the Custom builder) so they always match.
 */
export function ContactButtons({
  waLabel = "WhatsApp",
  waValue = site.phone,
  waMessage,
  emailLabel = "Email",
  emailValue = site.email,
  emailHref = `mailto:${site.email}`,
  className,
}: {
  waLabel?: string;
  waValue?: string;
  waMessage?: string;
  emailLabel?: string;
  emailValue?: string;
  emailHref?: string;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-4", className)}>
      <a
        href={whatsappUrl(waMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-20 items-center gap-5 bg-charcoal px-7 text-ivory transition-colors duration-500 hover:bg-ink-soft"
      >
        <MessageCircle size={24} strokeWidth={1.25} aria-hidden="true" />
        <span>
          <span className="block text-xs font-medium uppercase tracking-label text-taupe">{waLabel}</span>
          <span className="mt-1 block font-sans text-xl font-semibold tracking-tight tabular-nums">{waValue}</span>
        </span>
      </a>
      <a
        href={emailHref}
        className="flex min-h-20 items-center gap-5 border border-charcoal px-7 text-charcoal transition-colors duration-500 hover:bg-charcoal hover:text-ivory"
      >
        <Mail size={24} strokeWidth={1.25} aria-hidden="true" />
        <span>
          <span className="block text-xs font-medium uppercase tracking-label text-ink-soft">{emailLabel}</span>
          <span className="mt-1 block break-all font-sans text-xl font-semibold">{emailValue}</span>
        </span>
      </a>
    </div>
  );
}
