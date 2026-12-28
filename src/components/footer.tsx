import { FiArrowUp, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { useLanguage } from "../languageContext";
import { translations } from "../translations";

const profiles = [
  { href: "https://github.com/davidbolko", label: "GitHub", icon: FiGithub },
  { href: "https://linkedin.com/in/bolkodev", label: "LinkedIn", icon: FiLinkedin },
];

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer id="contact" aria-labelledby="contact-title">
      <div className="page-width contact-layout">
        <div>
          <h2 id="contact-title">{t.nav.contact}</h2>
          <a className="contact-email" href="mailto:bolko.dev@outlook.com">
            <FiMail aria-hidden="true" />
            bolko.dev@outlook.com
          </a>
        </div>

        <div className="profile-links">
          {profiles.map(({ href, label, icon: Icon }) => (
            <a key={label} className="text-link" href={href} target="_blank" rel="noreferrer">
              <Icon aria-hidden="true" />
              {label}
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="page-width copyright">
        <p>© {new Date().getFullYear()} Dávid Bolko</p>
        <a className="text-link" href="#home">
          {t.nav.backToTop} <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
