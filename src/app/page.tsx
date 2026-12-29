import { About } from "@/components/About";
import { Approach } from "@/components/Approach";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { FocusAreas } from "@/components/FocusAreas";
import { Hero } from "@/components/Hero";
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
        telephone: siteConfig.whatsappDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressCountry: "BR",
        },
        sameAs: [siteConfig.instagramUrl],
      }
    : null;

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
