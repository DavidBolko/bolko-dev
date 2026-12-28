import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import { useLanguage } from "../languageContext";
import { translations } from "../translations";
import HeroBackground from "./hero-background";

export default function HeroComponent() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <HeroBackground />

      <div className="page-width hero-layout">
        <h1 id="hero-title">
          Dávid <span>Bolko</span>
        </h1>
        <p className="hero-role">{t.hero.role}</p>
        <p className="hero-description">{t.hero.description}</p>

        <div className="hero-actions">
          <a className="primary-link" href="#projects">
            {t.hero.projects}
            <FiArrowDownRight aria-hidden="true" />
          </a>
          <a className="text-link" href="/BOLKO_CV.pdf" download>
            {t.about.downloadCv}
            <FiDownload aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
