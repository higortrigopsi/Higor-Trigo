import { getWhatsAppUrl, siteConfig } from "@/data/site";
import {
  InstagramIcon,
  MailIcon,
  VideoIcon,
  WhatsAppIcon,
} from "./Icons";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#inicio" className="brand brand--footer">
              <span className="brand__monogram" aria-hidden="true">
                {siteConfig.monogram}
              </span>
              <span className="brand__text">
                <strong>{siteConfig.name}</strong>
                <small>
                  {siteConfig.role} · {siteConfig.crp}
                </small>
              </span>
            </a>
            <p className="site-footer__brand-copy">
              Psicoterapia on-line para adolescentes e adultos com base na Terapia
              Cognitivo-Comportamental (TCC) e na Prática Baseada em Evidências.
            </p>
          </div>

          <div className="site-footer__column">
            <h2>Navegação</h2>
            <ul>
              <li>
                <a href="#sobre">Sobre</a>
              </li>
              <li>
                <a href="#atuacao">Principais demandas</a>
              </li>
              <li>
                <a href="#processo">Como funciona</a>
              </li>
              <li>
                <a href="#duvidas">Dúvidas frequentes</a>
              </li>
            </ul>
          </div>

          <div className="site-footer__column">
            <h2>Contato</h2>
            <ul className="site-footer__contacts">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="icon icon--sm" />
                  {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon className="icon icon--sm" />
                  {siteConfig.instagramHandle}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`}>
                  <MailIcon className="icon icon--sm" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span>
                  <VideoIcon className="icon icon--sm" />
                  Atendimento on-line · Todo o Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__ethics">
          <p>
            <strong>Aviso importante:</strong> este site tem caráter exclusivamente
            informativo e não substitui atendimento psicológico, diagnóstico ou
            atendimento de urgência. Em emergências, procure o serviço de saúde mais
            próximo, um CAPS ou acione o SAMU pelo telefone <strong>192</strong>. Em
            momentos de sofrimento intenso ou crise, o CVV oferece apoio emocional
            gratuito, 24 horas, pelo telefone <strong>188</strong>.
          </p>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p>Sigilo, ética e cuidado em cada encontro.</p>
        </div>
      </div>
    </footer>
  );
}
