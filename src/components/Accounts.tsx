import { accounts, linksForAccount } from "../data/site";
import { Container, Eyebrow, SectionIntro } from "./Section";
import { ExternalLink } from "./ExternalLink";

export function Accounts() {
  return (
    <section id="accounts" className="border-b border-line">
      <Container className="py-20 md:py-28">
        <SectionIntro eyebrow="01 — Featured" title="Work I handle">
          Digital support for these accounts: social media and creative production, customer
          inboxes, online catalogues, and AI workflows.
        </SectionIntro>

        <div className="mt-6">
          {accounts.map((account, index) => {
            const links = linksForAccount(account.id);
            return (
              <article key={account.id} className="border-t border-line py-12 md:py-16">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <Eyebrow className="text-muted">{String(index + 1).padStart(2, "0")}</Eyebrow>
                    <h3 className="mt-3 text-3xl tracking-tight text-ink md:text-4xl" translate="no">
                      {account.name}
                    </h3>
                    <p className="mt-3 text-accent">{account.role}</p>
                    <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
                      <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {account.status}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <dl className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <dt>
                          <Eyebrow className="text-muted">Category</Eyebrow>
                        </dt>
                        <dd className="mt-2 text-ink">{account.category}</dd>
                      </div>
                      <div>
                        <dt>
                          <Eyebrow className="text-muted">Focus</Eyebrow>
                        </dt>
                        <dd className="mt-2 text-ink">{account.focus}</dd>
                      </div>
                    </dl>

                    <ul className="mt-8 space-y-4">
                      {account.highlights.map((highlight) => (
                        <li key={highlight} className="grid grid-cols-[0.4rem_1fr] gap-4 text-ink-soft">
                          <span className="mt-2.5 size-1.5 bg-brass" aria-hidden="true" />
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {links.length > 0 ? (
                      <ul className="mt-8 flex flex-col items-start gap-3">
                        {links.map((link) => (
                          <li key={link.href}>
                            <ExternalLink
                              href={link.href}
                              className="text-sm font-medium text-accent underline-offset-4 hover:underline"
                            >
                              {link.label}
                            </ExternalLink>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
