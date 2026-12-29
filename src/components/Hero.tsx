import Image from "next/image";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LeafSprig,
  ShieldIcon,
} from "./Icons";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section id="inicio" className="hero section-anchor">
      <div className="hero__wash" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow">
            Psicologia clínica <span className="eyebrow__dot">·</span> {siteConfig.crp}
          </p>

          <h1 className="hero__title">
            {hero.titleBefore}{" "}
            <em>{hero.titleEmphasis}</em> {hero.titleAfter}
          </h1>

          <p className="hero__description">{hero.description}</p>

          <div className="hero__actions">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="button button--primary button--large"
            >
              {hero.primaryCta}
              <ArrowUpRightIcon className="icon" />
            </a>
            <a href="#sobre" className="text-link">
              {hero.secondaryCta}
              <ArrowRightIcon className="icon icon--sm" />
            </a>
          </div>

          <div className="hero__facts" aria-label="Informações rápidas do atendimento">
            <div className="hero__fact">
              <span className="hero__fact-label">Modalidade</span>
              <strong>{siteConfig.attendanceMode}</strong>
            </div>
            <div className="hero__fact">
              <span className="hero__fact-label">Público atendido</span>
              <strong>{siteConfig.audience}</strong>
            </div>
            <div className="hero__fact hero__fact--ethics">
              <ShieldIcon className="icon" />
              <span>Sigilo profissional em todas as sessões</span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-label="Composição visual editorial">
          <div className="hero-arch-outline" aria-hidden="true" />
          <div className="hero-arch-frame">
            <Image
              src={siteConfig.environmentImage}
              alt="Interior iluminado e acolhedor, usado como imagem ilustrativa do ambiente de atendimento"
              fill
              preload
              sizes="(max-width: 900px) 88vw, (max-width: 1280px) 44vw, 540px"
              className="hero-arch-frame__image"
            />
            <div className="hero-arch-frame__gradient" aria-hidden="true" />
            <p className="hero-arch-frame__caption">{hero.imageCaption}</p>
          </div>

          <div className="hero-seal" aria-hidden="true">
            <span>{siteConfig.monogram}</span>
            <small>Psicologia</small>
          </div>

          <figure className="hero-quote-card">
            <LeafSprig className="hero-quote-card__sprig" />
            <span className="hero-quote-card__eyebrow">Um convite à escuta</span>
            <blockquote>“Nem tudo precisa ser carregado em silêncio.”</blockquote>
            <figcaption>
              <span className="hero-quote-card__line" aria-hidden="true" />
              {siteConfig.approachLabel}
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="container themes-strip" aria-label="Temas trabalhados em psicoterapia">
        <ul>
          {siteConfig.themes.map((theme) => (
            <li key={theme}>
              <span className="themes-strip__diamond" aria-hidden="true" />
              {theme}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
