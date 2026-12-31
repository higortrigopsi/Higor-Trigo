"use client";

import { useEffect } from "react";

/**
 * Anima a entrada de qualquer elemento marcado com `data-reveal` quando ele
 * entra na tela. O CSS só esconde esses elementos depois que este componente
 * marca o <html> com `data-reveal-ready`, então sem JavaScript (ou com
 * "reduzir movimento" ativo) o conteúdo continua visível normalmente.
 *
 * `data-reveal="late"` espera o elemento subir mais na tela (topo acima de 65%
 * da altura) antes de animar. É usado na colagem do topo, para a montagem não
 * acontecer no celular com só uma pontinha dela à vista.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const reveal: IntersectionObserverCallback = (entries, source) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          source.unobserve(entry.target);
        }
      }
    };

    const observer = new IntersectionObserver(reveal, {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.12,
    });
    const lateObserver = new IntersectionObserver(reveal, {
      rootMargin: "0px 0px -35% 0px",
    });

    // Elementos que já estão na tela aparecem sem esperar a animação.
    const viewportBottom = window.innerHeight;
    for (const element of elements) {
      const isLate = element.dataset.reveal === "late";
      const limit = viewportBottom * (isLate ? 0.65 : 0.9);
      if (element.getBoundingClientRect().top < limit) {
        element.classList.add("is-revealed");
      } else {
        (isLate ? lateObserver : observer).observe(element);
      }
    }

    root.dataset.revealReady = "";

    return () => {
      observer.disconnect();
      lateObserver.disconnect();
      delete root.dataset.revealReady;
    };
  }, []);

  return null;
}
