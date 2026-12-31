import Image from "next/image";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ShieldIcon,
} from "./Icons";
import { ThemesMarquee } from "./ThemesMarquee";

/**
 * Colagem do topo em camadas. Cada peça é um recorte da mesma arte (729 × 950 px);
 * x, y, w e h dizem onde ela fica dentro da arte. Empilhadas nessa ordem, as peças
 * reproduzem a colagem inteira; a entrada em sequência é feita só com CSS.
 */
const COLLAGE = { width: 729, height: 950 };

const collagePieces = [
  { id: "papeis-esq", x: 0, y: 100, w: 297, h: 718 },
  { id: "papeis-dir", x: 335, y: 51, w: 383, h: 853 },
  { id: "pessoa", x: 48, y: 0, w: 618, h: 873 },
  { id: "livros", x: 498, y: 541, w: 231, h: 255 },
  { id: "selfie", x: 38, y: 651, w: 264, h: 299 },
  { id: "selo", x: 66, y: 43, w: 136, h: 135 },
  { id: "etiqueta", x: 411, y: 779, w: 244, h: 158 },
];

/** Sombra única da colagem, já desfocada no arquivo (maior que a arte). */
const collageShadow = { x: -70, y: -44, w: 869, h: 1090 };

/** Posição e largura de uma peça, em % da arte. */
function placeInCollage(piece: { x: number; y: number; w: number }) {
  return {
    left: `${(piece.x / COLLAGE.width) * 100}%`,
    top: `${(piece.y / COLLAGE.height) * 100}%`,
    width: `${(piece.w / COLLAGE.width) * 100}%`,
  };
}

/** A colagem ocupa no máximo 520px (ou 92% da tela no celular). */
function pieceSizes(width: number) {
  const share = width / COLLAGE.width;
  return `(max-width: 600px) ${Math.ceil(share * 92)}vw, ${Math.ceil(share * 520)}px`;
}

export function Hero() {
  const { hero } = siteConfig;
  const heroAlt = `Colagem com o retrato de ${siteConfig.name}, ${siteConfig.role} (${siteConfig.crp}), de beca na formatura em Psicologia`;

  return (
    <section id="inicio" className="hero section-anchor">
      <div className="container hero__grid">
        <div className="hero__content">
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
              <ArrowRightIcon className="icon icon--sm text-link__arrow" />
            </a>
          </div>

          <p className="hero__assurance">
            <ShieldIcon className="icon" />
            <span>Sigilo profissional em todas as sessões</span>
          </p>
        </div>

        <figure className="hero__visual">
          <div className="hero-collage" role="img" aria-label={heroAlt} data-reveal="late">
            <Image
              src="/images/colagem/sombra.webp"
              alt=""
              width={435}
              height={546}
              loading="eager"
              sizes={pieceSizes(collageShadow.w)}
              className="hero-collage__shadow"
              style={placeInCollage(collageShadow)}
            />
            {collagePieces.map((piece) => (
              <Image
                key={piece.id}
                src={`/images/colagem/${piece.id}.webp`}
                alt=""
                width={piece.w}
                height={piece.h}
                preload={piece.id === "pessoa"}
                loading={piece.id === "pessoa" ? undefined : "eager"}
                sizes={pieceSizes(piece.w)}
                className={`hero-collage__piece hero-collage__piece--${piece.id}`}
                style={placeInCollage(piece)}
              />
            ))}
          </div>

          <figcaption className="hero-id">
            <strong>{siteConfig.name}</strong> · {siteConfig.role} ·{" "}
            {siteConfig.crp}
          </figcaption>
        </figure>
      </div>

      <ThemesMarquee />
    </section>
  );
}
