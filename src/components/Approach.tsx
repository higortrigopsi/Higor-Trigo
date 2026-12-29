import { getWhatsAppUrl, siteConfig } from "@/data/site";
import {
  ArrowUpRightIcon,
  CheckIcon,
  MapPinIcon,
  VideoIcon,
} from "./Icons";

export function Approach() {
  const { approach } = siteConfig;

  return (
    <section id="processo" className="section approach section-anchor">
      <div className="container">
        <div className="approach__grid">
          <div className="approach__intro">
            <div className="approach__intro-sticky">
              <p className="eyebrow">{approach.eyebrow}</p>
              <h2 className="section-title">{approach.title}</h2>
              <p className="approach__description">{approach.description}</p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Tirar dúvidas no WhatsApp
                <ArrowUpRightIcon className="icon icon--sm" />
              </a>
            </div>
          </div>

          <ol className="process-list">
            {approach.steps.map((step) => (
              <li key={step.number} className="process-step">
                <span className="process-step__number" aria-hidden="true">
                  {step.number}
                </span>
                <div className="process-step__body">
                  <span className="process-step__tag">{step.tag}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="modalities">
          {approach.modalities.map((modality) => (
            <article key={modality.type} className="modality-card">
              <div className="modality-card__header">
                <span className="modality-card__icon" aria-hidden="true">
                  {modality.type === "online" ? <VideoIcon /> : <MapPinIcon />}
                </span>
                <span className="modality-card__tag">
                  {modality.type === "online" ? "De onde estiver" : siteConfig.locationLabel}
                </span>
              </div>
              <h3>{modality.title}</h3>
              <p>{modality.description}</p>
              <ul>
                {modality.details.map((detail) => (
                  <li key={detail}>
                    <CheckIcon className="icon icon--sm" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
