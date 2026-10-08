import { Mail, MessageCircle } from "lucide-react";
import { site, whatsappUrl, whatsappUrlFor } from "@/data/site";
import { cn } from "@/lib/utils";

export interface WhatsAppContact {
  label?: string;
  value: string;
  number?: string;
}

export function ContactButtons({
  waContacts,
  waLabel = "WhatsApp",
  waValue = site.phone,
  waMessage,
  emailLabel = "Email",
  emailValue = site.email,
  emailHref = `mailto:${site.email}`,
  className,
}: {
  waContacts?: WhatsAppContact[];
  waLabel?: string;
  waValue?: string;
  waMessage?: string;
  emailLabel?: string;
  emailValue?: string;
  emailHref?: string;
  className?: string;
}) {
  const contacts = waContacts ?? [{ label: waLabel, value: waValue }];

  return (
    <div className={cn("grid gap-4", className)}>
      {contacts.map((c, i) => (
        <a
          key={c.number ?? i}
          href={c.number ? whatsappUrlFor(c.number, waMessage) : whatsappUrl(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-20 items-center gap-5 bg-charcoal px-7 text-ivory transition-colors duration-500 hover:bg-ink-soft"
        >
          <MessageCircle size={24} strokeWidth={1.25} aria-hidden="true" />
          <span>
            <span className="block text-xs font-medium uppercase tracking-label text-taupe">{c.label ?? "WhatsApp"}</span>
            <span className="mt-1 block font-sans text-xl font-semibold tracking-tight tabular-nums">{c.value}</span>
          </span>
        </a>
      ))}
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
