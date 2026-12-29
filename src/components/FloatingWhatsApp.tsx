"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

/**
 * Atalho fixo para o WhatsApp. Some enquanto o botão principal do topo, o CTA
 * final ou o rodapé estão na tela, para não duplicar a ação nem cobrir texto.
 * Sem JavaScript ele permanece sempre visível.
 */
export function FloatingWhatsApp() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setIsHidden(visible.size > 0);
    });

    document
      .querySelectorAll(".hero__actions, .final-cta__box, .site-footer")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`floating-whatsapp${isHidden ? " is-hidden" : ""}`}
      aria-label="Conversar pelo WhatsApp"
    >
      <WhatsAppIcon className="icon" />
      <span>WhatsApp</span>
    </a>
  );
}
