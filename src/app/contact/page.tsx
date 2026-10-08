import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ImageReveal } from "@/components/ImageReveal";
import { ContactButtons } from "@/components/ContactButtons";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { images } from "@/data/images";
import { site, whatsappContacts } from "@/data/site";
import { buildMetadata, localBusinessJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Peoples Carpet Corporation, Bhadohi, Uttar Pradesh, by WhatsApp or email. Tell us about your project, collection or sourcing requirement.",
  path: "/contact",
});

export default function ContactPage() {
  const a = site.address;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title={<>Let&rsquo;s create something distinctive.</>}
        intro={<p>Tell us about your project, collection or sourcing requirement, by WhatsApp or email.</p>}
      />

      <section className="pb-24 md:pb-36">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <ContactButtons waContacts={whatsappContacts} />

              <div className="mt-14">
                <h2 className="label text-ink-soft">{site.name}</h2>
                <address className="mt-6 font-display text-[1.75rem] not-italic leading-snug">
                  {a.street}
                  <br />
                  {a.locality} – {a.postalCode}
                  <br />
                  {a.region}, {a.country}
                </address>
                <p className="mt-6 text-[13px] text-ink-soft">CEPC Membership {site.cepcMembership}</p>
              </div>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <ImageReveal image={images.origin} ratio="aspect-[4/5]" sizes="(min-width:1024px) 44vw, 100vw" priority />
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Map" className="border-t border-charcoal/15">
        <iframe
          title={`Map showing ${a.street}, ${a.locality}`}
          src={site.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[420px] w-full border-0 grayscale md:h-[520px]"
        />
        <Container className="py-5 text-[13px] text-ink-soft">
          <a href={site.mapsLinkUrl} target="_blank" rel="noopener noreferrer" className="link-line">
            Open in Google Maps
          </a>
        </Container>
      </section>
      <JsonLd data={localBusinessJsonLd} />
    </>
  );
}
