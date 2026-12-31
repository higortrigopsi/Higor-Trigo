import { siteConfig } from "@/data/site";

// Duas cópias da lista para o letreiro rolar sem emenda.
const marqueeThemes = [...siteConfig.themes, ...siteConfig.themes];

/**
 * Letreiro de temas de ponta a ponta. Pausa quando o mouse passa por cima;
 * com "reduzir movimento" ativo o CSS mostra a lista parada.
 */
export function ThemesMarquee() {
  return (
    <div
      className="themes-marquee"
      role="group"
      aria-label="Temas trabalhados em psicoterapia"
    >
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
  );
}
