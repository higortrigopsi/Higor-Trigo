import Image from "next/image";
import { siteConfig } from "@/data/site";
import { ShieldIcon } from "./Icons";
import { revealDelay } from "./reveal";

export function About() {
  const { about } = siteConfig;
  const credentials = [
    { label: "Registro profissional", value: siteConfig.crp },
    { label: "Abordagem", value: "TCC" },
    { label: "Modalidade", value: siteConfig.attendanceMode },
    { label: "Público atendido", value: siteConfig.audience },
  ];

  return (
    <section id="sobre" className="section about section-anchor">
      <div className="container about__grid">
        <div className="about__visual" data-reveal>
          <div className="portrait-frame">
            <Image
              src={siteConfig.portraitImage}
              alt={`Retrato de ${siteConfig.name}, ${siteConfig.role}`}
              fill
              sizes="(max-width: 900px) 86vw, 420px"
              className="portrait-frame__image"
            />
          </div>
          <div className="about__visual-note">
            <ShieldIcon className="icon" />
            <span>
              Atendimento pautado pelo Código de Ética Profissional do Psicólogo.
            </span>
          </div>
        </div>

        <div className="about__content" data-reveal style={revealDelay(1)}>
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
