import Image from "next/image";

import { PhotoGallery } from "@/app/components/PhotoGallery";
import { whatsappDisplay, whatsappUrl } from "@/lib/contact";
import { galleryCatalog, images } from "@/lib/images";
import { btnFill, cn, ctaTextLink, focusRing, pagePad } from "@/lib/ui";

const navLinks = [
  { label: "Productos", href: "#productos" },
  { label: "Galería", href: "#galeria" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

const products = [
  {
    name: "Pan dulce artesanal",
    description: "Recetas tradicionales con mantequilla y canela real.",
    image: images.products.panDulce,
    alt: "Conchas recién horneadas en bandeja, vainilla y chocolate",
  },
  {
    name: "Pasteles de temporada",
    description: "Sabores que cambian con cada estación del año.",
    image: images.products.pasteles,
    alt: "Tarta de chocolate con fresas, frambuesas y moras",
  },
  {
    name: "Galletas y postres",
    description: "Porciones perfectas para compartir o regalar.",
    image: images.products.galletas,
    alt: "Galletas con mermelada en forma de corazón y azúcar cristal",
  },
];

const navLinkClass = cn(
  "text-sm no-underline transition-colors duration-150 ease-out",
  "hover:text-cta active:text-cta-hover",
  focusRing
);

export default function Home() {
  return (
    <div className="min-h-dvh">
      <a
        className={cn(
          "absolute left-4 top-4 z-50 -translate-y-[200%] bg-foreground px-3 py-2",
          "text-sm font-medium text-accent-ink no-underline",
          "focus:translate-y-0",
          focusRing
        )}
        href="#contenido"
      >
        Saltar al contenido
      </a>

      <header
        className={cn(
          pagePad,
          "relative z-10 flex flex-wrap items-center justify-between gap-4 py-6",
          "max-md:gap-2"
        )}
        id="inicio"
      >
        <a
          className={cn(
            "font-serif text-lg font-semibold tracking-[0.14em] no-underline",
            focusRing
          )}
          href="#inicio"
        >
          PANYKANELA
        </a>
        <nav
          className="max-md:order-3 max-md:basis-full"
          aria-label="Principal"
        >
          <ul className="m-0 flex list-none flex-wrap gap-4 p-0 max-md:justify-start">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className={navLinkClass} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          className={cn(btnFill, "mt-0 shrink-0 px-4")}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pedir
        </a>
      </header>

      <main id="contenido">
        <section
          className={cn(
            pagePad,
            "scroll-mt-6 flex min-h-[min(48dvh,26rem)] flex-col justify-end",
            "border-b border-rule bg-peach-wash pb-12 pt-10",
            "max-md:min-h-0 max-md:pb-8 max-md:pt-8"
          )}
          aria-labelledby="hero-heading"
        >
          <p className="m-0 mb-6 text-xs tracking-widest text-muted uppercase">
            Repostería artesanal · Temporada 2026
          </p>
          <h1
            id="hero-heading"
            className={cn(
              "m-0 max-w-[16ch] font-serif text-[clamp(2.25rem,6.5vw,3.75rem)]",
              "leading-[1.05] font-semibold tracking-tight wrap-anywhere",
              "max-md:max-w-none"
            )}
          >
            Hecho en casa, horneado con amor
          </h1>
          <p className="mt-6 max-w-[42ch] text-ink-2">
            Transformamos ingredientes simples en momentos dulces. Cada pieza se
            prepara a mano, con recetas de familia y la calidez de un hogar.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 max-md:flex-col max-md:items-stretch">
            <a
              className={btnFill}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir por WhatsApp
            </a>
            <a className={ctaTextLink} href="#galeria">
              <span>Ver galería</span>
            </a>
          </div>
        </section>

        <hr
          className="mx-auto my-0 h-0 w-[calc(100%-clamp(2rem,8vw,5rem))] max-w-[calc(72rem-5rem)] border-0 border-t-[3px] border-foreground"
          aria-hidden="true"
        />

        <section id="productos" className="scroll-mt-6" aria-labelledby="products-heading">
          <p className="border-b border-rule py-4 text-center text-xs tracking-widest text-muted uppercase">
            Temporada 2026 · tres líneas de repostería
          </p>
          <div className={cn(pagePad, "scroll-mt-6 pt-12 pb-4")}>
            <h2
              id="products-heading"
              className="m-0 font-serif text-4xl font-semibold wrap-anywhere"
            >
              Lo que horneamos
            </h2>
            <p className="mt-4 max-w-[48ch] text-ink-2">
              Selección de lo mejor de nuestra repostería artesanal. Cada pieza
              sale en pequeños lotes, lista para compartir.
            </p>
          </div>
          <div
            className={cn(
              pagePad,
              "grid grid-cols-1 gap-8 pb-12 md:grid-cols-3 md:gap-x-8 md:gap-y-10"
            )}
          >
            {products.map((product) => (
              <article
                key={product.name}
                className="grid min-w-0 grid-rows-[auto_auto_auto_auto] gap-4"
              >
                <a
                  className={cn(
                    "relative block aspect-[3/4] overflow-hidden border border-rule-2",
                    "bg-paper-2 no-underline transition-[border-color] duration-150",
                    "hover:border-rule",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
                    "group"
                  )}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 48rem) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </a>
                <h3 className="m-0 font-serif text-xl font-semibold">
                  {product.name}
                </h3>
                <p className="m-0 text-sm text-ink-2">{product.description}</p>
                <a
                  className={cn(
                    "w-fit text-sm no-underline transition-colors duration-150",
                    "hover:text-cta active:text-cta-hover",
                    focusRing
                  )}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar disponibilidad
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="galeria"
          className="scroll-mt-6 border-t border-rule"
          aria-labelledby="gallery-heading"
        >
          <p className="border-b border-rule py-4 text-center text-xs tracking-widest text-muted uppercase">
            {galleryCatalog.length} fotos · pan dulce, pasteles, galletas,
            temporada
          </p>
          <div className={cn(pagePad, "scroll-mt-6 pt-16 pb-4")}>
            <h2
              id="gallery-heading"
              className="m-0 font-serif text-4xl font-semibold wrap-anywhere"
            >
              Del horno a la mesa
            </h2>
            <p className="mt-4 max-w-[48ch] text-ink-2">
              Cada foto es un lote recién salido: pan dulce, pasteles de
              temporada, galletas y detalles que horneamos con calma. Toca una
              imagen para verla más grande.
            </p>
          </div>
          <PhotoGallery />
        </section>

        <section
          id="nosotros"
          className={cn(pagePad, "scroll-mt-6 border-t border-rule pt-16 pb-12")}
          aria-labelledby="story-heading"
        >
          <h2
            id="story-heading"
            className="m-0 font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-tight font-semibold tracking-tight wrap-anywhere"
          >
            Nuestra historia
          </h2>
          <p className="mt-6 max-w-[42ch] text-ink-2">
            PANYKANELA nació del deseo de compartir la repostería casera con
            quienes buscan algo auténtico. Horneamos en pequeños lotes, cuidamos
            cada detalle y elegimos ingredientes de calidad para que cada bocado
            se sienta especial.
          </p>
          <div className="mt-8 max-md:[&_a]:w-full">
            <a
              className={btnFill}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer
        id="contacto"
        className={cn(
          "scroll-mt-6 mt-12 border-t border-rule bg-peach-wash",
          "py-12 pb-16"
        )}
      >
        <div className={cn(pagePad, "max-w-[42ch]")}>
          <p className="m-0 font-accent text-lg leading-snug italic">
            Con cariño,
            <br />
            <span className="mt-2 block font-sans text-lg font-semibold not-italic">
              — PANYKANELA
            </span>
          </p>
          <p className="mt-6 text-sm text-muted">
            P.D. — Los pedidos van por WhatsApp ({whatsappDisplay}).{" "}
            <a
              className={cn("text-cta underline", focusRing)}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir chat
            </a>
            .
          </p>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "fixed right-6 bottom-6 z-40 flex h-[3.25rem] items-center justify-center",
          "gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-accent-ink",
          "no-underline shadow-float transition-transform duration-150 ease-out",
          "hover:-translate-y-0.5 active:translate-y-0 motion-reduce:hover:translate-y-0",
          "max-md:h-[3.25rem] max-md:w-[3.25rem] max-md:p-0",
          focusRing
        )}
        aria-label="Contactar por WhatsApp"
      >
        <Image
          src="/whatsapp.svg"
          alt=""
          width={22}
          height={22}
          aria-hidden
          className="shrink-0"
        />
        <span className="max-md:hidden">WhatsApp</span>
      </a>
    </div>
  );
}
