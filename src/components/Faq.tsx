import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

export function Faq() {
  const { faq } = siteConfig;

  return (
    <section id="duvidas" className="section faq section-anchor">
      <div className="container faq__grid">
        <div className="faq__intro" data-reveal>
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 className="section-title">{faq.title}</h2>
          <p className="faq__description">{faq.description}</p>

          <div className="faq__contact-card">
            <p>Ainda ficou com alguma pergunta?</p>
            <span>Fale diretamente comigo pelos canais de atendimento.</span>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <WhatsAppIcon className="icon icon--sm" />
              Conversar pelo WhatsApp
            </a>
          </div>
        </div>

        <div className="faq-list" data-reveal>
          {faq.items.map((item, index) => (
            <details
              key={item.question}
              className="faq-item"
              open={index === 0 ? true : undefined}
            >
              <summary>
                <span>{item.question}</span>
                <span className="faq-item__plus" aria-hidden="true" />
              </summary>
              <div className="faq-item__answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
