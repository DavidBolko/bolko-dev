import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { FiMail } from "react-icons/fi";

import { useLanguage } from "../languageContext";
import { translations } from "../translations";

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer
      id="contact"
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-primary">
              {t.footer.eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              {t.footer.title}
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-muted">
              {t.footer.description}
            </p>

            <a
              href="mailto:bolko.dev@outlook.com"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              <FiMail size={17} />
              {t.footer.email}
            </a>
          </div>

          <div className="flex items-center gap-5 text-muted">
            <a
              href="https://github.com/davidbolko"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-foreground"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://linkedin.com/in/bolkodev"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-foreground"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} Dávid Bolko
          </span>

          <span>
            bolko.dev
          </span>
        </div>
      </div>
    </footer>
  );
}