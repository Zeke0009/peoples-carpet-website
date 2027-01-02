import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export interface WhatsAppContact {
  /** First name. Together with `photo`, switches the button to the face + name layout. */
  name?: string;
  /** Square face photo in /public, e.g. "/images/team/face-iftekhar.jpg". */
  photo?: string;
  label?: string;
  value: string;
  /** Digits only, country code first, no +. Defaults to the site's main number. */
  number?: string;
}

const DEFAULT_MESSAGE = "Hello, I would like to discuss a carpet project.";
const waLink = (number?: string, message?: string) =>
  `https://wa.me/${number ?? site.whatsappNumber}?text=${encodeURIComponent(message ?? DEFAULT_MESSAGE)}`;

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/**
 * The site's "get in touch" buttons. A WhatsApp contact with a `photo` and `name` shows a round
 * face with a small WhatsApp badge; without them it keeps the plain icon + caption layout
 * (used by the Custom page). The email button is always last.
 */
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
          href={waLink(c.number, waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={c.name ? `WhatsApp ${c.name}, ${c.value}` : undefined}
          className="flex min-h-24 items-center gap-3 rounded-lg border border-ivory/10 sm:gap-5 bg-charcoal px-6 text-ivory transition-colors duration-500 hover:bg-ink-soft"
        >
          {c.photo ? (
            <span className="relative shrink-0">
              <span className="block h-14 w-14 overflow-hidden sm:h-16 sm:w-16 rounded-full ring-1 ring-taupe/70 ring-offset-[3px] ring-offset-charcoal">
                <Image src={c.photo} alt="" width={128} height={128} className="h-full w-full object-cover" />
              </span>
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-taupe text-charcoal ring-2 ring-charcoal">
                <WhatsAppGlyph className="h-3.5 w-3.5" />
              </span>
            </span>
          ) : (
            <MessageCircle size={24} strokeWidth={1.25} aria-hidden="true" />
          )}
          <span>
            {c.name ? (
              <>
                <span className="block whitespace-nowrap font-sans text-[clamp(12px,3.8vw,16px)] font-semibold uppercase tracking-normal sm:text-xl sm:tracking-wide">{c.name}</span>
                <span className="mt-1 block font-sans text-[15px] font-medium tabular-nums text-taupe sm:text-lg">{c.value}</span>
              </>
            ) : (
              <>
                <span className="block text-xs font-medium uppercase tracking-label text-taupe">{c.label ?? "WhatsApp"}</span>
                <span className="mt-1 block font-sans text-xl font-semibold tracking-tight tabular-nums">{c.value}</span>
              </>
            )}
          </span>
        </a>
      ))}
      <a
        href={emailHref}
        className="flex min-h-24 items-center gap-5 rounded-lg border border-charcoal px-6 text-charcoal transition-colors duration-500 hover:bg-charcoal hover:text-ivory"
      >
        <Mail size={24} strokeWidth={1.25} aria-hidden="true" />
        <span>
          <span className="block text-xs font-medium uppercase tracking-label text-ink-soft">{emailLabel}</span>
          <span className="mt-1 block break-all font-sans text-base font-semibold sm:text-xl">{emailValue}</span>
        </span>
      </a>
    </div>
  );
}
