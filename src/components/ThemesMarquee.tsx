"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site";
import { PauseIcon, PlayIcon } from "./Icons";

// Duas cópias da lista para o letreiro rolar sem emenda.
const marqueeThemes = [...siteConfig.themes, ...siteConfig.themes];

/**
 * Letreiro de temas com botão de pausa (WCAG 2.2.2). Com "reduzir movimento"
 * ativo o CSS mostra a lista parada e esconde o botão.
 */
export function ThemesMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      className={`themes-marquee${isPaused ? " is-paused" : ""}`}
      role="group"
      aria-label="Temas trabalhados em psicoterapia"
    >
      <button
        type="button"
        className="themes-marquee__toggle"
        aria-label={isPaused ? "Retomar letreiro" : "Pausar letreiro"}
        onClick={() => setIsPaused((paused) => !paused)}
      >
        {isPaused ? <PlayIcon className="icon" /> : <PauseIcon className="icon" />}
      </button>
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
