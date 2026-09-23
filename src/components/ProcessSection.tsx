import type { ProcessStep } from "@/types";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { ImageReveal } from "./ImageReveal";
import { Reveal } from "./Reveal";

/** Compact row of the five stages, used on the home page. The numbering is real: these stages happen in order. */
export function ProcessSummary({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((s, i) => (
        <li key={s.id} className="border-t border-charcoal/25 pt-5">
          <p className="text-[13px] text-ink-soft">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="t-h3 mt-3">{s.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Full-length walkthrough with a photograph per stage, used on the Craft page. */
export function ProcessStory({ steps }: { steps: ProcessStep[] }) {
  return (
    <div>
      {steps.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section key={s.id} aria-labelledby={`step-${s.id}`} className="border-t border-charcoal/15 py-20 md:py-28">
            <Container>
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
                <div className={cn("lg:row-start-1", flip ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7 lg:col-start-1")}>
                  <ImageReveal image={s.image} ratio="aspect-[16/11]" sizes="(min-width:1024px) 58vw, 100vw" />
                </div>
                <Reveal className={cn("lg:row-start-1", flip ? "lg:col-span-4 lg:col-start-1" : "lg:col-span-4 lg:col-start-9")}>
                  <p className="text-[13px] text-ink-soft">
                    Stage {i + 1} of {steps.length}
                  </p>
                  <h2 id={`step-${s.id}`} className="t-h2 mt-4">
                    {s.title}
                  </h2>
                  <p className="mt-7 max-w-[46ch] text-ink-soft">{s.text}</p>
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
