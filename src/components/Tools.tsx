import { toolGroups } from "../data/site";
import { Container, SectionIntro } from "./Section";

export function Tools() {
  return (
    <section id="tools" className="border-b border-line">
      <Container className="py-20 md:py-28">
        <SectionIntro eyebrow="04 — Tools" title="Tools and platforms">
          The digital stack behind content, automation, storefronts, and customer inboxes.
        </SectionIntro>

        <ul className="mt-12 border-t border-line">
          {toolGroups.map((group) => (
            <li
              key={group.name}
              className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:items-start md:gap-8 md:py-7"
            >
              <h3 className="text-2xl tracking-tight text-ink md:col-span-4">{group.name}</h3>
              <ul className="space-y-1.5 md:col-span-8">
                {group.items.map((item) => (
                  <li key={item} className="leading-relaxed text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
