import { liveWork } from "../data/site";
import { displayHost } from "../lib/url";
import { Container, SectionIntro } from "./Section";

export function LiveWork() {
  return (
    <section id="work" className="border-b border-line">
      <Container className="py-20 md:py-28">
        <SectionIntro eyebrow="05 — Live work" title="See the work">
          Public pages for accounts I support. Each link opens in a new tab.
        </SectionIntro>

        <ul className="mt-12 border-t border-line">
          {liveWork.map((link) => (
            <li key={link.href} className="border-b border-line">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-7 transition-colors hover:bg-paper-deep md:grid-cols-12 md:items-center md:gap-8 md:px-4 md:-mx-4"
              >
                <div className="md:col-span-8">
                  <h3 className="text-2xl tracking-tight text-ink transition-colors group-hover:text-accent">
                    {link.label}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{link.detail}</p>
                  <p className="mt-2 text-sm break-words text-muted">{displayHost(link.href)}</p>
                </div>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-accent md:col-span-4 md:justify-end">
                  Open
                  <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                    <path
                      d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </p>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
