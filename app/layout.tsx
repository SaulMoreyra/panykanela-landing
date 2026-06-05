import type { Metadata } from "next";
import { Inter, Lora, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://panykanela.mx"
  ),
  title: "PANYKANELA | Repostería Artesanal",
  description:
    "Repostería artesanal en Oaxaca. Pan dulce, pasteles y postres horneados con amor. Pide por WhatsApp.",
  openGraph: {
    siteName: "PANYKANELA",
    title: "PANYKANELA | Repostería Artesanal",
    description:
      "Pan dulce, pasteles de temporada y galletas hechas a mano. Pide por WhatsApp.",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/images/conchas-bandeja-mexicanas.webp",
        width: 1200,
        height: 1600,
        alt: "Conchas artesanales de PANYKANELA",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${lora.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
