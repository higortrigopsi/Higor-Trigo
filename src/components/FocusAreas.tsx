import { siteConfig } from "@/data/site";
import { LeafSprig } from "./Icons";
import { revealDelay } from "./reveal";

export function FocusAreas() {
  const { focus } = siteConfig;

  return (
    <section id="atuacao" className="section focus section-anchor">
      <LeafSprig className="focus__decoration" />
      <div className="container">
        <div className="focus__header" data-reveal>
          <div>
            <p className="eyebrow eyebrow--light">{focus.eyebrow}</p>
            <h2 className="section-title section-title--light">{focus.title}</h2>
          </div>
          <p className="focus__intro">{focus.description}</p>
        </div>

        <div className="focus__grid">
          {focus.areas.map((area, index) => (
            <article
              key={area.number}
              className="focus-card"
              data-reveal
              style={revealDelay(index % 3)}
            >
              <span className="focus-card__number" aria-hidden="true">
                {area.number}
              </span>
              <span className="focus-card__mark" aria-hidden="true" />
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>

        <p className="focus__footnote" data-reveal>
          {focus.footerNote}
        </p>
      </div>
    </section>
  );
}
