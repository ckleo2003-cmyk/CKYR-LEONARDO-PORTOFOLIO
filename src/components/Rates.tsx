import { rates } from "../data/site";
import { Container, SectionIntro } from "./Section";

export function Rates() {
  if (rates.length === 0) return null;

  return (
    <section id="rates" className="border-b border-line">
      <Container className="py-20 md:py-28">
        <SectionIntro eyebrow="06 — Rates" title="Rates" />
        <ul className="mt-12 border-t border-line">
          {rates.map((rate) => (
            <li
              key={rate.name}
              className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <h3 className="text-2xl tracking-tight md:col-span-4">{rate.name}</h3>
              <p className="text-ink-soft md:col-span-5">{rate.detail}</p>
              <p className="font-medium md:col-span-3 md:text-right">{rate.price}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
