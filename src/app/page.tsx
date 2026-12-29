import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { FocusAreas } from "@/components/FocusAreas";
import { Hero } from "@/components/Hero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppIcon } from "@/components/Icons";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export default function HomePage() {
  const structuredData = !siteConfig.isPreview
    ? {
        "@context": "https://schema.org",
        "@type": "Psychologist",
        name: siteConfig.name,
        description: siteConfig.hero.description,
        telephone: "+55 33 99919-6381",
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressCountry: "BR",
        },
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
        knowsAbout: [
          "Terapia Cognitivo-Comportamental (TCC)",
          "Prática Baseada em Evidências (PBE)",
          "Psicoterapia para adolescentes e adultos",
        ],
        sameAs: [siteConfig.instagramUrl],
      }
    : null;

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <SiteHeader />

      <main id="conteudo">
        <Hero />
        <About />
        <FocusAreas />
        <Approach />
        <Faq />
        <FinalCta />
      </main>

      <SiteFooter />
      <ScrollReveal />

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Conversar pelo WhatsApp"
      >
        <WhatsAppIcon className="icon" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
