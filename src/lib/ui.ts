/** Utilidades Tailwind compartidas (tokens en styles/globals.css @theme). */

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus";

export const pagePad =
  "mx-auto w-full min-w-0 max-w-6xl px-[clamp(1rem,4vw,2.5rem)]";

export const btnFill = [
  "inline-flex min-h-11 items-center justify-center border border-cta bg-cta",
  "px-6 py-3 text-sm font-medium text-accent-ink no-underline",
  "transition-[background,border-color,transform] duration-150 ease-out",
  "hover:border-cta-hover hover:bg-cta-hover",
  "active:translate-y-px",
  focusRing,
].join(" ");

export const ctaTextLink = [
  "inline-block text-sm font-medium no-underline",
  "[&>span]:border-b [&>span]:border-foreground [&>span]:transition-colors",
  "hover:[&>span]:border-cta hover:[&>span]:text-cta",
  "active:[&>span]:translate-y-px",
  focusRing,
].join(" ");

export function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Prefija una ruta de asset con la base del sitio (`import.meta.env.BASE_URL`),
 * necesario al desplegar en una subcarpeta (GitHub Pages /panykanela-landing/).
 */
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
