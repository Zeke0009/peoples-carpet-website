import Link from "next/link";
import { footerNav, site } from "@/data/site";
import { Container } from "./Container";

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
            <p className="text-xs font-medium uppercase tracking-wordmark">{site.name}</p>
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
              <p className="mt-2">
                <a href={site.phoneHref}>
                  {site.phone}
                </a>
              </p>
            </address>
            {social.length > 0 && (
              <ul className="mt-8 flex gap-6">
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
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
