import { ContactButtons } from "./ContactButtons";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { whatsappContacts } from "@/data/site";

export function CTASection({
  title = "Let\u2019s create something distinctive.",
  text = "Tell us about your project, collection or sourcing requirement, by WhatsApp or email.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-sand py-24 md:py-40" aria-labelledby="cta-title">
      <Container>
        {/* items-center keeps the buttons vertically centered against the heading, on the right. */}
        <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-7">
            <h2 id="cta-title" className="t-h2 max-w-[16ch] md:t-h1 md:max-w-[14ch]">
              {title}
            </h2>
            <p className="mt-8 max-w-[44ch] text-charcoal/80">{text}</p>
          </div>
          <ContactButtons waContacts={whatsappContacts} className="lg:col-span-5 lg:col-start-8" />
        </Reveal>
      </Container>
    </section>
  );
}
