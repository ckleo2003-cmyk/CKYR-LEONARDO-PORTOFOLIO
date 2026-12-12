import { processSteps } from "../data/site";
import { Container, SectionIntro } from "./Section";

export function Process() {
  return (
    <section id="process" className="tone-night bg-night text-paper">
      <Container className="py-20 md:py-28">
        <SectionIntro eyebrow="03 — Process" title="How I work" tone="night">
          From a first look at the channels to steady execution and short, clear updates.
        </SectionIntro>

        <ol className="mt-14 grid gap-px border border-night-line bg-night-line md:grid-cols-2">
          {processSteps.map((step) => (
            <li key={step.number} className="bg-night p-8 md:p-10">
              <p className="font-serif text-5xl font-normal italic text-brass-light">{step.number}</p>
              <h3 className="mt-8 text-2xl tracking-tight text-paper">{step.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-night-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
