import { useState, type KeyboardEvent } from "react";
import { serviceCategories, services, type ServiceFilter } from "../data/site";
import { Container, SectionIntro } from "./Section";

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function Services() {
  const [active, setActive] = useState<ServiceFilter>("All");
  const visible = active === "All" ? services : services.filter((service) => service.category === active);
  const activeTabId = `service-tab-${slug(active)}`;

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const key = event.key;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") return;
    event.preventDefault();

    let next = index;
    if (key === "ArrowRight") next = (index + 1) % serviceCategories.length;
    if (key === "ArrowLeft") next = (index - 1 + serviceCategories.length) % serviceCategories.length;
    if (key === "Home") next = 0;
    if (key === "End") next = serviceCategories.length - 1;

    const category = serviceCategories[next];
    if (!category) return;
    setActive(category);
    document.getElementById(`service-tab-${slug(category)}`)?.focus();
  }

  return (
    <section id="services" className="border-b border-line">
      <Container className="py-20 md:py-28">
        <SectionIntro eyebrow="02 — Services" title="How I can help">
          Six services across social media, AI integration, and e-commerce support. Filter by the
          kind of work you need.
        </SectionIntro>

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter services by category"
        >
          {serviceCategories.map((category, index) => {
            const selected = active === category;
            const count =
              category === "All"
                ? services.length
                : services.filter((service) => service.category === category).length;

            return (
              <button
                key={category}
                id={`service-tab-${slug(category)}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="service-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(category)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 border px-4 text-sm font-medium transition-colors ${
                  selected
                    ? "border-ink bg-ink text-paper"
                    : "border-line bg-transparent text-ink hover:border-ink"
                }`}
              >
                {category}
                <span className={selected ? "text-paper/70" : "text-muted"}>{count}</span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {active === "All"
            ? `Showing all ${visible.length} services`
            : `Showing ${visible.length} ${active} services`}
        </p>

        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={activeTabId}
          tabIndex={0}
          className="mt-4 outline-offset-8"
        >
          <ul key={active} className="rise border-b border-line">
            {visible.map((service, index) => (
              <li
                key={service.title}
                data-category={service.category}
                className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:gap-8 md:py-8"
              >
                <p className="font-serif text-lg text-muted md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="md:col-span-8">
                  <h3 className="text-2xl tracking-tight text-ink">{service.title}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{service.description}</p>
                </div>
                <p className="text-sm text-accent md:col-span-3 md:pt-2 md:text-right">{service.category}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
