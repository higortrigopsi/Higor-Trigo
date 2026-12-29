"use client";

import { useEffect } from "react";

/**
 * Anima a entrada de qualquer elemento marcado com `data-reveal` quando ele
 * entra na tela. O CSS só esconde esses elementos depois que este componente
 * marca o <html> com `data-reveal-ready`, então sem JavaScript (ou com
 * "reduzir movimento" ativo) o conteúdo continua visível normalmente.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    // Elementos que já estão na tela aparecem sem esperar a animação.
    const viewportBottom = window.innerHeight;
    for (const element of elements) {
      if (element.getBoundingClientRect().top < viewportBottom * 0.9) {
        element.classList.add("is-revealed");
      } else {
        observer.observe(element);
      }
    }

    root.dataset.revealReady = "";

    return () => {
      observer.disconnect();
      delete root.dataset.revealReady;
    };
  }, []);

  return null;
}
