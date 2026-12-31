"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig, getWhatsAppUrl } from "@/data/site";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#atuacao", label: "Atuação" },
  { href: "#processo", label: "Como funciona" },
  { href: "#duvidas", label: "Dúvidas" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    function handleResize() {
      if (window.innerWidth > 960) {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {siteConfig.isPreview && (
        <div className="preview-notice" role="note">
          <div className="container preview-notice__inner">
            <span className="preview-notice__badge">Prévia</span>
            <p>
              Layout demonstrativo — CRP, contatos, abordagem e textos profissionais
              serão substituídos pelos dados reais.
            </p>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#inicio" className="brand" onClick={closeMenu}>
            <span className="brand__monogram" aria-hidden="true">
              <span className="brand__psi" />
            </span>
            <span className="brand__text">
              <strong>{siteConfig.name}</strong>
              <small>{siteConfig.role}</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="button button--bronze button--small desktop-cta"
          >
            Agendar conversa
            <ArrowUpRightIcon className="icon icon--sm button__arrow" />
          </a>

          <button
            ref={toggleButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setIsOpen((current) => !current)}
          >
            {isOpen ? <CloseIcon className="icon" /> : <MenuIcon className="icon" />}
          </button>
        </div>

        <div
          id="menu-mobile"
          className={`mobile-menu${isOpen ? " is-open" : ""}`}
          aria-hidden={!isOpen}
        >
          <nav className="container mobile-menu__inner" aria-label="Menu mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
              >
                {link.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="button button--bronze mobile-menu__cta"
              onClick={closeMenu}
              tabIndex={isOpen ? 0 : -1}
            >
              Agendar conversa
              <ArrowUpRightIcon className="icon button__arrow" />
            </a>
            <p className="mobile-menu__meta">
              {siteConfig.crp} · {siteConfig.attendanceMode}
            </p>
          </nav>
        </div>
      </header>
    </>
  );
}
