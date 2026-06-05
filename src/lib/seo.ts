import { whatsappDisplay, whatsappUrl } from "@/lib/contact";
import { withBase } from "@/lib/ui";

const SITE_ORIGIN = (
  import.meta.env.PUBLIC_SITE_URL ?? "https://saulmoreyra.github.io"
).replace(/\/$/, "");

/** URL absoluta a partir de una ruta del sitio (incluye la base del deploy). */
export function absoluteUrl(path: string): string {
  return new URL(withBase(path), `${SITE_ORIGIN}/`).href;
}

/** Raíz absoluta del sitio incluyendo la base (sin barra final). */
const SITE_URL = absoluteUrl("/").replace(/\/$/, "");

/** Datos canónicos del negocio (repostería en Oaxaca). */
export const business = {
  name: "PANYKANELA",
  legalName: "PANYKANELA Repostería Artesanal",
  url: SITE_URL,
  description:
    "Repostería artesanal en Oaxaca de Juárez: pan dulce, pasteles de temporada, galletas y postres horneados a mano. Pedidos por WhatsApp.",
  /** Teléfono público (mismo canal que WhatsApp). */
  telephone: whatsappDisplay,
  whatsappUrl,
  priceRange: "$$",
  currenciesAccepted: "MXN",
  /** Imagen principal (formato horizontal recomendado para tarjetas sociales). */
  ogImagePath: "/images/roles-canela-glaseados-primer-plano.webp",
  ogImageWidth: 1600,
  ogImageHeight: 1200,
  logoPath: "/brand/logo-original.png",
  address: {
    locality: "Oaxaca de Juárez",
    region: "Oaxaca",
    regionCode: "MX-OAX",
    postalCode: "68000",
    country: "MX",
  },
  /** Coordenadas aproximadas del centro de Oaxaca de Juárez. */
  geo: {
    latitude: 17.0654,
    longitude: -96.7237,
  },
  areaServed: ["Oaxaca de Juárez", "Valles Centrales", "Oaxaca"],
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "20:00" },
    { days: ["Saturday"], opens: "09:00", closes: "18:00" },
    { days: ["Sunday"], opens: "10:00", closes: "15:00" },
  ],
  social: [whatsappUrl],
} as const;

export const seoKeywords = [
  "repostería artesanal Oaxaca",
  "pan dulce Oaxaca",
  "pastelería Oaxaca de Juárez",
  "pasteles de temporada Oaxaca",
  "galletas artesanales Oaxaca",
  "postres a domicilio Oaxaca",
  "panadería artesanal",
  "PANYKANELA",
] as const;

/** JSON-LD: negocio local (Bakery) para resultados enriquecidos y SEO local. */
export function bakeryJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": `${business.url}/#bakery`,
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    url: business.url,
    image: absoluteUrl(business.ogImagePath),
    logo: absoluteUrl(business.logoPath),
    telephone: business.telephone,
    priceRange: business.priceRange,
    currenciesAccepted: business.currenciesAccepted,
    paymentAccepted: "Efectivo, Transferencia",
    servesCuisine: "Repostería, Panadería",
    address: {
      "@type": "PostalAddress",
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    areaServed: business.areaServed.map((name) => ({
      "@type": "City",
      name,
    })),
    openingHoursSpecification: business.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    sameAs: business.social,
  };
}

/** JSON-LD: sitio web. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${business.url}/#website`,
    name: business.name,
    url: business.url,
    description: business.description,
    inLanguage: "es-MX",
    publisher: { "@id": `${business.url}/#bakery` },
  };
}
