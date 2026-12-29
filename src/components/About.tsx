import Image from "next/image";
import { siteConfig } from "@/data/site";
import { LeafSprig, ShieldIcon } from "./Icons";

export function About() {
  const { about } = siteConfig;
  const credentials = [
    { label: "Registro profissional", value: siteConfig.crp },
    { label: "Abordagem", value: siteConfig.therapyApproach },
    { label: "Modalidade", value: siteConfig.attendanceMode },
    { label: "Público atendido", value: siteConfig.audience },
  ];

  return (
    <section id="sobre" className="section about section-anchor">
      <div className="container about__grid">
        <div className="about__visual">
          <div className="portrait-frame">
            {siteConfig.portraitImage ? (
              <Image
                src={siteConfig.portraitImage}
                alt={`Retrato de ${siteConfig.name}, ${siteConfig.role}`}
                fill
                sizes="(max-width: 900px) 86vw, 420px"
                className="portrait-frame__image"
              />
            ) : (
              <div className="portrait-placeholder">
                {siteConfig.showPhotoPlaceholder && (
                  <span className="portrait-placeholder__tag">Espaço para sua foto</span>
                )}
                <div className="portrait-placeholder__arch" aria-hidden="true">
                  <LeafSprig className="portrait-placeholder__sprig" />
                  <span className="portrait-placeholder__monogram">
                    {siteConfig.monogram}
                  </span>
                </div>
                {siteConfig.showPhotoPlaceholder && (
                  <p className="portrait-placeholder__caption">
                    Retrato profissional em ambiente iluminado
                  </p>
                )}
              </div>
            )}
          </div>
          <div className="about__visual-note">
            <ShieldIcon className="icon" />
            <span>
              Atendimento pautado pelo Código de Ética Profissional do Psicólogo.
            </span>
          </div>
        </div>

        <div className="about__content">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 className="section-title">{about.title}</h2>

          <div className="about__copy">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 36)}>{paragraph}</p>
            ))}
          </div>

          <dl className="about__credentials">
            {credentials.map((item) => (
              <div key={item.label} className="about__credential">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="about__signature">
            <p className="about__signature-name">{siteConfig.name}</p>
            <p className="about__signature-note">
              {siteConfig.crp} · {about.signatureNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
