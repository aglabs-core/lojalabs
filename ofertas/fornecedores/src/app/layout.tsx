import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_URL, url } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: url("/") },
  title: "Fornecedores de moda no atacado em 12 segmentos | Edição 2026",
  description:
    "Compare referências de atacado em 12 segmentos. A lista em PDF tem 1.681 registros, dos quais 1.675 têm link. Acesso pela Members.",
  openGraph: {
    title: "Fornecedores de moda no atacado em 12 segmentos — Edição 2026",
    description:
      "Consulte 12 segmentos de atacado em PDF. Os canais de contato variam por fornecedor.",
    type: "website",
    locale: "pt_BR",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fdfbf7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
