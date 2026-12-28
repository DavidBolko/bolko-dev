import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import portfolio from "../data.json";
import { useLanguage } from "../languageContext";
import { translations } from "../translations";

export default function AboutSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="about" className="page-width" aria-labelledby="about-title">
      <div className="section-rule about-layout">
        <div className="portrait-frame">
          <img
            className="about-portrait"
            src="/me.jpg"
            alt="Dávid Bolko"
            width={3024}
            height={4032}
            loading="lazy"
          />
        </div>

        <h2 id="about-title">{t.about.title}</h2>
        <div className="about-copy">
          <p>
            {t.about.workingAt} <strong>{portfolio.company}</strong>.
          </p>
          {portfolio.about[language].split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="profile-links">
            <a className="primary-link" href="#contact">
              {t.nav.contact} <FiArrowDownRight aria-hidden="true" />
            </a>
            <a className="text-link" href="/BOLKO_CV.pdf" download>
              {t.about.downloadCv} <FiDownload aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
