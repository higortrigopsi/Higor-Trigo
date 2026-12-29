import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const seoTitle = `${siteConfig.name} | Psicólogo Clínico (CRP 04/88432) — TCC`;
const seoDescription =
  "Higor Trigo, psicólogo (CRP 04/88432), formado pela UNEC e PBE pelo NEPSI MG. Psicoterapia on-line com TCC para adolescentes e adultos em todo o Brasil.";

export const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  keywords: [
    "Higor Trigo",
    "psicólogo",
    "psicólogo online",
    "terapia cognitivo-comportamental",
    "TCC",
    "psicoterapia para adolescentes",
    "psicoterapia para adultos",
    "CRP 04/88432",
  ],
  robots: siteConfig.isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  );
}
