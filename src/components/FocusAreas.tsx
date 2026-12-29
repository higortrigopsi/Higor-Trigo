import { siteConfig } from "@/data/site";
import { LeafSprig } from "./Icons";

export function FocusAreas() {
  const { focus } = siteConfig;

  return (
    <section id="atuacao" className="section focus section-anchor">
      <LeafSprig className="focus__decoration" />
      <div className="container">
        <div className="focus__header">
          <div>
            <p className="eyebrow eyebrow--light">{focus.eyebrow}</p>
            <h2 className="section-title section-title--light">{focus.title}</h2>
          </div>
          <p className="focus__intro">{focus.description}</p>
        </div>

        <div className="focus__grid">
          {focus.areas.map((area) => (
            <article key={area.number} className="focus-card">
              <div className="focus-card__top">
                <span className="focus-card__number">{area.number}</span>
                <span className="focus-card__mark" aria-hidden="true" />
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>

        <p className="focus__footnote">{focus.footerNote}</p>
      </div>
    </section>
  );
}
