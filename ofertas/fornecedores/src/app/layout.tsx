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
  title: "1.681 Fornecedores de Moda no Atacado — Contatos Diretos | Edição 2026",
  description:
    "Lista com 1.681 contatos diretos de fornecedores de moda no atacado, com Instagram e WhatsApp clicáveis, organizados por 12 segmentos. Entrega imediata em PDF.",
  openGraph: {
    title: "1.681 Fornecedores de Moda no Atacado — Edição 2026",
    description:
      "Contatos diretos com Instagram e WhatsApp clicáveis, organizados por segmento e cidade. Entrega imediata.",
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
