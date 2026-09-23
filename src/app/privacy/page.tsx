import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Privacy Policy", description: "How Peoples Carpet Corporation handles enquiry information.", path: "/privacy", noindex: true });

export default function PrivacyPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Privacy Policy", path: "/privacy" }]} title="Privacy Policy" />
      <section className="pb-28">
        <Container>
          <div className="prose-editorial">
            <p className="border border-charcoal/25 p-5 text-sm text-ink-soft" role="note">
              Draft for review. This starter text describes only what the website does today. It must be checked and completed by the company and its legal adviser before launch, including any analytics, cookies or data-retention practices.
            </p>
            <h2 className="t-h3 !mt-12">Information we collect</h2>
            <p>When you send an enquiry, we receive the details you enter: your name, company, email address, phone number, country, project details and any reference file you attach.</p>
            <h2 className="t-h3 !mt-12">How we use it</h2>
            <p>We use this information to respond to your enquiry and to discuss your project or requirement.</p>
            <h2 className="t-h3 !mt-12">Contact</h2>
            <p>
              For any question about your information, write to <a className="link-line" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
