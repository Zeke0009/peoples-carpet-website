import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Terms", description: "Terms of use for the Peoples Carpet Corporation website.", path: "/terms", noindex: true });

export default function TermsPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Terms", path: "/terms" }]} title="Terms" />
      <section className="pb-28">
        <Container>
          <div className="prose-editorial">
            <p className="border border-charcoal/25 p-5 text-sm text-ink-soft" role="note">
              Draft for review. This starter text must be checked and completed by the company and its legal adviser before launch.
            </p>
            <h2 className="t-h3 !mt-12">Use of this website</h2>
            <p>The content on this website is provided for general information about {site.name} and its carpets. Nothing on the website is an offer or a quotation. Sizes, materials, colours and availability are confirmed in writing for each enquiry.</p>
            <h2 className="t-h3 !mt-12">Images and content</h2>
            <p>Photographs, designs and text on this website belong to {site.name} unless stated otherwise, and may not be reproduced without permission.</p>
            <h2 className="t-h3 !mt-12">Contact</h2>
            <p>
              Questions about these terms can be sent to <a className="link-line" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
