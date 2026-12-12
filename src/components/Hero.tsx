import { portrait, profile, specialties } from "../data/site";
import { publicSrc } from "../lib/url";
import { Container, Eyebrow } from "./Section";

function PortraitFrame() {
  const hasPortrait = portrait.src.length > 0;

  return (
    <figure className="order-1 w-44 max-w-full sm:w-52 lg:order-2 lg:col-span-3 lg:w-full">
      <div className="relative aspect-[4/5] overflow-hidden border border-line bg-paper-deep">
        {hasPortrait ? (
          <img
            src={publicSrc(portrait.src)}
            alt={portrait.alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
      </div>
      {hasPortrait ? null : (
        <figcaption className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted">
          Headshot
        </figcaption>
      )}
    </figure>
  );
}

export function Hero() {
  return (
    <div id="top">
      <Container className="pt-14 pb-16 md:pt-20 md:pb-20">
        <Eyebrow className="text-accent">{profile.location}</Eyebrow>
        <h1
          className="mt-5 text-[clamp(2.8rem,11vw,6.4rem)] leading-[0.9] tracking-[-0.035em] text-ink"
          translate="no"
        >
          <span className="block">Ckyr M.</span>
          <span className="block">Leonardo</span>
        </h1>
        <p className="mt-6 max-w-3xl text-[clamp(1.35rem,2.15vw,1.85rem)] leading-[1.25] text-ink">
          <span className="block">{profile.roleLines[0]}</span>
          <span className="block">
            AI Integration & <br className="min-[480px]:hidden" />
            E-commerce Support
          </span>
        </p>

        <div className="mt-12 grid items-start gap-10 border-t border-line pt-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="text-[1.0625rem] leading-relaxed text-ink-soft">{profile.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#accounts"
                className="inline-flex min-h-11 items-center bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent"
              >
                Featured work
              </a>
              <a
                href="#services"
                className="inline-flex min-h-11 items-center border border-ink px-5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Services
              </a>
            </div>
          </div>

          <PortraitFrame />

          <aside className="order-3 lg:col-span-3">
            <Eyebrow className="text-muted">Specialties</Eyebrow>
            <ul className="mt-4 space-y-2">
              {specialties.map((name) => (
                <li key={name} className="border-b border-line py-2 text-ink last:border-b-0">
                  {name}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </div>
  );
}
