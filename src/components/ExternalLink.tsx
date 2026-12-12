import type { ReactNode } from "react";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" aria-hidden="true">
      <path
        d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 ${className ?? ""}`}
    >
      <span>{children}</span>
      <ArrowIcon />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
