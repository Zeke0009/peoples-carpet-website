import Link from "next/link";
import { footerNav, site, whatsappContacts, whatsappUrlFor } from "@/data/site";
import { Container } from "./Container";
import Image from "next/image";
export function Footer() {
  const social = [
    { label: "Instagram", href: site.social.instagram },
    { label: "LinkedIn", href: site.social.linkedin },
  ].filter((s) => s.href);

  return (
    <footer className="bg-charcoal text-ivory">
      <Container className="py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
           <div className="flex flex-col items-start gap-2.5">
  <span className="relative h-20 w-20 shrink-0">
    <Image src="/images/logo.png" alt="" fill className="object-contain" />
  </span>
  <span className="text-xs font-medium uppercase tracking-wordmark">{site.name}</span>
</div>
            <p className="mt-8 max-w-md font-display text-[2rem] leading-[1.15] text-sand md:text-4xl">
              Handmade carpets.
              <br />
              Crafted in Bhadohi.
              <br />
              Since 1972.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-8">
            <ul className="space-y-3 text-[15px]">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-[15px] lg:col-span-3">
            <address className="not-italic">
              <p>
                Quazipur, {site.address.locality},
                <br />
                {site.address.region}, {site.address.country}
              </p>
              <p className="mt-4">
                <a href={`mailto:${site.email}`} className="break-all">
                  {site.email}
                </a>
              </p>
              {whatsappContacts.map((c) => (
                <p key={c.number} className="mt-2">
                  <a href={whatsappUrlFor(c.number ?? site.whatsappNumber)} target="_blank" rel="noopener noreferrer">
                    {c.value}
                  </a>
                </p>
              ))}
            </address>
            {site.social.instagram && (
              <p className="mt-6">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on Instagram`}
                  className="inline-flex items-center gap-2.5"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="h-5 w-5">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-[13px] text-taupe md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All Rights Reserved.
            <span className="ml-3 hidden md:inline">CEPC Membership {site.cepcMembership}</span>
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
