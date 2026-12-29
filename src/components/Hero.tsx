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
  const heroAlt = `Retrato de ${siteConfig.name}, ${siteConfig.role} (${siteConfig.crp})`;

  // Duas cópias da lista para o letreiro rolar sem emenda.
  const marqueeThemes = [...siteConfig.themes, ...siteConfig.themes];

  return (
    <section id="inicio" className="hero section-anchor">
      <div className="hero__wash" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light">
            Psicologia clínica <span className="eyebrow__dot">·</span> {siteConfig.crp}
          </p>

          <h1 className="hero__title">
            {hero.titleBefore} <em>{hero.titleEmphasis}</em>{" "}
            <span className="hero__title-after">{hero.titleAfter}</span>
          </h1>

          <p className="hero__description">{hero.description}</p>

          <div className="hero__actions">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="button button--bronze button--large"
            >
              {hero.primaryCta}
              <ArrowUpRightIcon className="icon button__arrow" />
            </a>
            <a href="#sobre" className="text-link text-link--light">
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
              src={siteConfig.portraitImage}
              alt={heroAlt}
              fill
              preload
              sizes="(max-width: 900px) 88vw, (max-width: 1280px) 44vw, 540px"
              className="hero-arch-frame__image is-portrait"
            />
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

      <div className="themes-marquee" aria-label="Temas trabalhados em psicoterapia">
        <ul className="themes-marquee__track">
          {marqueeThemes.map((theme, index) => (
            <li
              key={`${theme}-${index}`}
              aria-hidden={index >= siteConfig.themes.length ? true : undefined}
            >
              {theme}
              <span className="themes-marquee__diamond" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
