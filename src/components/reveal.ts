import type { CSSProperties } from "react";

/** Atraso escalonado (em passos de 90ms) para elementos com `data-reveal`. */
export function revealDelay(step: number): CSSProperties {
  return { "--reveal-delay": `${step * 90}ms` } as CSSProperties;
}
