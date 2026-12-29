import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { ArrowUpRightIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

export function FinalCta() {
  const { cta } = siteConfig;

  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="container">
        <div className="final-cta__box">
          <div className="final-cta__arch" aria-hidden="true" />
          <div className="final-cta__content">
            <p className="eyebrow eyebrow--light">{cta.eyebrow}</p>
            <h2 id="final-cta-title" className="final-cta__title">
              {cta.titleBefore} <em>{cta.titleEmphasis}</em> {cta.titleAfter}
            </h2>
            <p className="final-cta__description">{cta.description}</p>

            <div className="final-cta__actions">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="button button--cream button--large"
              >
                <WhatsAppIcon className="icon" />
                Chamar no WhatsApp
                <ArrowUpRightIcon className="icon icon--sm" />
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button--ghost-light"
              >
                <InstagramIcon className="icon" />
                {siteConfig.instagramHandle}
              </a>
            </div>
          </div>

          <div className="final-cta__meta">
            <div>
              <span>Atendimento</span>
              <strong>{siteConfig.attendanceMode}</strong>
            </div>
            <div>
              <span>Localização</span>
              <strong>{siteConfig.locationLabel}</strong>
            </div>
            <div>
              <span>Registro</span>
              <strong>{siteConfig.crp}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
