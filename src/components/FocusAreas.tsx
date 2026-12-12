import { focusAreas } from "../data/site";
import { Eyebrow } from "./Section";

export function FocusAreas() {
  return (
    <section aria-labelledby="focus-heading" className="border-y border-line bg-paper-deep">
      <h2 id="focus-heading" className="sr-only">
        Areas of support
      </h2>
      <div className="mx-auto grid max-w-6xl md:grid-cols-3">
        {focusAreas.map((area, index) => (
          <article
            key={area.title}
            className={`px-5 py-8 md:px-8 md:py-10 ${
              index > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""
            }`}
          >
            <Eyebrow className="text-muted">{String(index + 1).padStart(2, "0")}</Eyebrow>
            <h3 className="mt-3 text-2xl tracking-tight text-ink">{area.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{area.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
