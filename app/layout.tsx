import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "B'eldy D'andy — Savon Beldi Premium du Maroc",
  description:
    "Le secret du hammam marocain, livré au Gabon. Savon beldi 100% naturel, 100% marocain, fabriqué à la main.",
  keywords: "savon beldi, hammam marocain, Gabon, cosmétique naturel, gommage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${cormorant.variable} ${lato.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
