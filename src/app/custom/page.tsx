import { PageHeader } from "@/components/PageHeader";
import { CustomStudio } from "@/components/CustomStudio";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Custom Carpets",
  description:
    "Develop a custom carpet around your dimensions, materials, colours, patterns, constructions and textures. Start a custom project with Peoples Carpet Corporation.",
  path: "/custom",
});

export default function CustomPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Custom", path: "/custom" }]}
        title="Made around your vision"
        intro={
          <p>
            Every project has its own requirements. Our custom carpet capabilities allow designers, architects, buyers and clients to develop carpets around specific dimensions, materials, colours, patterns, constructions and textures.
          </p>
        }
      />
      <CustomStudio />
    </>
  );
}
