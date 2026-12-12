import { contact, hasContact, navigation, profile } from "../data/site";
import { ExternalLink } from "./ExternalLink";
import { Container } from "./Section";

export function Footer() {
  return (
    <footer className="bg-paper">
      <Container className="py-16 md:py-20">
        <div>
          <p className="font-serif text-4xl tracking-tight text-ink" translate="no">
            {profile.name}
          </p>
          <p className="mt-3 max-w-xl text-balance leading-relaxed text-ink-soft">{profile.role}</p>
          <p className="mt-6 max-w-3xl text-lg leading-snug text-balance text-ink md:max-w-none">
            {profile.availability}
          </p>
        </div>

        {hasContact ? (
          <div id="contact" className="mt-12 border-t border-line pt-10">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">Contact</p>
            <ul className="mt-4 space-y-2 text-lg">
              {contact.email ? (
                <li>
                  <a className="hover:text-accent" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact.phone ? (
                <li>
                  <a className="hover:text-accent" href={`tel:${contact.phone.replace(/\s+/g, "")}`}>
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact.linkedin ? (
                <li>
                  <ExternalLink href={contact.linkedin} className="hover:text-accent">
                    LinkedIn
                  </ExternalLink>
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a className="hover:text-ink" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </Container>
    </footer>
  );
}
