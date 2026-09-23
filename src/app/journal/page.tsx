import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { JournalBrowser } from "@/components/JournalBrowser";
import { articles } from "@/data/journal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Journal",
  description: "Articles on carpet craft, design, materials, interiors and Bhadohi from Peoples Carpet Corporation.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Journal", path: "/journal" }]}
        title="Journal"
        intro={<p>Notes on craft, design, materials and interiors.</p>}
      />
      <section className="pb-24 md:pb-40">
        <Container>
          <JournalBrowser articles={articles} />
        </Container>
      </section>
    </>
  );
}
