import { motion } from "motion/react";
import {
  FiBriefcase,
  FiDownload,
} from "react-icons/fi";

import portfolio from "../data.json";

import { useLanguage } from "../languageContext";
import { translations } from "../translations";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: {
    opacity: 0,
    y: 40,
  },

  whileInView: {
    opacity: 1,
    y: 0,
  },

  viewport: {
    once: true,
    amount: 0.45,
    margin: "0px 0px -80px 0px",
  },
};

export default function AboutSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="about"
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_260px]">
        <motion.div
          {...fadeUp}
          transition={{
            duration: 1,
            ease: EASE,
          }}
        >
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            {t.about.title}
          </h2>

          <div className="mt-6 space-y-4 text-justify leading-8 text-muted">
            {portfolio.about[language]
              .split("\n\n")
              .map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
          </div>
        </motion.div>

        <motion.aside
          {...fadeUp}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: EASE,
          }}
          className="flex flex-col items-center p-6"
        >
          <img
            src="/me.jpg"
            alt="Dávid Bolko"
            className="size-32 rounded-full border border-border object-cover"
          />

          <div className="mt-5 text-center">
            <p className="font-medium">
              Dávid Bolko
            </p>

            <p className="text-sm text-muted">
              {t.about.role}
            </p>
          </div>

          <div className="my-5 h-px w-full bg-border" />

          <div className="flex w-full items-center gap-3">
            <div className="rounded-md border border-border p-2 text-primary">
              <FiBriefcase size={16} />
            </div>

            <div>
              <p className="text-xs text-muted">
                {t.about.workingAt}
              </p>

              <p className="text-sm font-medium">
                {portfolio.company}
              </p>
            </div>
          </div>

          <a
            href="/cv/david-bolko-cv.pdf"
            download
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium transition hover:bg-primary"
          >
            <FiDownload size={17} />
            {t.about.downloadCv}
          </a>
        </motion.aside>
      </div>
    </section>
  );
}