/** Resolve a public-folder file name against Vite's base path. Absolute URLs pass through. */
export function publicSrc(src: string): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  const base = import.meta.env.BASE_URL;
  return `${base}${src.replace(/^\//, "")}`;
}

export function displayHost(href: string): string {
  try {
    const url = new URL(href);
    const path = url.pathname.replace(/\/$/, "");
    return `${url.host}${path}`;
  } catch {
    return href;
  }
}
