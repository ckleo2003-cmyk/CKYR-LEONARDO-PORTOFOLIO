import { useEffect, useState } from "react";
import { hasContact, navigation, profile, rates } from "../data/site";

const sectionIds = navigation.map((item) => item.href.slice(1));

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 16" className="size-5" aria-hidden="true">
      <path
        d={open ? "M2 2 L18 14 M18 2 L2 14" : "M1 1.5 H19 M1 8 H19 M1 14.5 H19"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  const items = [
    ...navigation,
    ...(rates.length > 0 ? [{ href: "#rates", label: "Rates" }] : []),
    ...(hasContact ? [{ href: "#contact", label: "Contact" }] : []),
  ];

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const current = visible[0];
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.2, 0.5] },
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="h-0.5 bg-accent" aria-hidden="true" />
      <div className="relative z-40 mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-9 shrink-0 place-items-center border border-ink font-serif text-sm text-ink">
            CL
          </span>
          <span className="truncate text-[15px] font-medium tracking-tight" translate="no">
            {profile.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {items.map((item) => {
            const id = item.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`text-sm tracking-wide ${isActive ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                <span>{item.label}</span>
                <span
                  className={`mt-1 block h-px ${isActive ? "bg-accent" : "bg-transparent"}`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <MenuIcon open={open} />
        </button>

        <nav
          id="site-menu"
          hidden={!open}
          aria-label="Primary"
          className="absolute inset-x-0 top-full z-40 border-b border-line bg-paper md:hidden"
        >
          <ul className="flex flex-col px-5 py-3">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-3 font-serif text-3xl tracking-tight"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-ink/20 md:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </header>
  );
}
