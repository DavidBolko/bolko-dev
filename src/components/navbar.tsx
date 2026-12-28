import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useLanguage } from "../languageContext";
import { translations } from "../translations";

const languages = ["sk", "en"] as const;
const sections = ["home", "about", "projects", "contact"] as const;

export function Navbar() {
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;
  const [active, setActive] = useState<(typeof sections)[number]>("home");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = sections.map((id) => document.getElementById(id)!);
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const index = targets.findLastIndex((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4);
      setActive(bottom ? "contact" : sections[index] ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="page-width header-layout">
        <a className="wordmark" href="#home" aria-label="bolko.dev" onClick={() => setOpen(false)}>
          bolko<span>.dev</span>
        </a>
        <button className="menu-toggle" type="button" ref={toggle} aria-label={t.label}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" className="site-nav" aria-label={t.label} data-open={open}>
          {sections.map((id) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {t[id]}
            </a>
          ))}
        </nav>
        <div className="language-switch" role="group" aria-label={t.language}>
          {languages.map((option) => (
            <button key={option} type="button" lang={option}
              aria-label={option === "sk" ? "Slovenčina" : "English"}
              aria-pressed={language === option} onClick={() => setLanguage(option)}>
              {option.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
