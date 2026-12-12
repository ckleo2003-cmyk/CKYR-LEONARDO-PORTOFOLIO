import type { ReactNode } from "react";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className ?? ""}`}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-medium uppercase tracking-[0.18em] ${className ?? ""}`}>{children}</p>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  tone = "paper",
  children,
}: {
  eyebrow: string;
  title: string;
  tone?: "paper" | "night";
  children?: ReactNode;
}) {
  const eyebrowClass = tone === "night" ? "text-brass-light" : "text-accent";
  const titleClass = tone === "night" ? "text-paper" : "text-ink";
  const bodyClass = tone === "night" ? "text-night-soft" : "text-ink-soft";

  return (
    <div className="max-w-2xl">
      <Eyebrow className={eyebrowClass}>{eyebrow}</Eyebrow>
      <h2 className={`mt-3 text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.05] tracking-[-0.03em] ${titleClass}`}>
        {title}
      </h2>
      {children ? <div className={`mt-5 text-lg leading-relaxed ${bodyClass}`}>{children}</div> : null}
    </div>
  );
}
