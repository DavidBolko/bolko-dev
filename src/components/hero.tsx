import { motion } from "motion/react";

import { CiMail } from "react-icons/ci";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiChevronsDown } from "react-icons/fi";

import HeroBackground from "./hero-background";

import { useLanguage } from "../languageContext";
import { translations } from "../translations";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const socialLinks = [
  {
    href: "https://github.com/davidbolko",
    label: "GitHub",
    icon: FaGithub,
  },
  {
    href: "https://linkedin.com/in/bolkodev",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
];

export default function HeroComponent() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-background"
    >
      <HeroBackground />

      <div className="absolute -bottom-24 left-[5%] size-125 rounded-full bg-primary/15 blur-[140px]" />

      <div className="pointer-events-none absolute inset-0 z-10 opacity-20 mix-blend-soft-light">
        <svg className="h-full w-full">
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.7"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>

          <rect
            width="100%"
            height="100%"
            filter="url(#noise)"
          />
        </svg>
      </div>

      <div className="relative z-20 flex min-h-screen max-w-6xl items-center px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={item}
            className="mb-6 text-sm text-muted"
          >
            {t.hero.role}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-6xl font-semibold tracking-tight md:text-8xl lg:text-9xl"
          >
            Dávid{" "}
            <span className="text-primary">
              Bolko
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-base leading-7 text-muted md:text-lg"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              {t.hero.projects}
            </a>

            <a
              href="#about"
              className="rounded-md border border-border px-5 py-2.5 text-sm font-medium transition hover:bg-surface"
            >
              {t.hero.about}
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex items-center gap-4"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="text-muted transition hover:-translate-y-0.5 hover:text-foreground"
                >
                  <Icon size={20} />
                </a>
              );
            })}

            <a
              href="mailto:bolko.dev@outlook.com"
              aria-label="Email"
              className="text-muted transition hover:-translate-y-0.5 hover:text-foreground"
            >
              <CiMail size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1,
        }}
        className="absolute bottom-8 left-8 z-20"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted"
        >
          <span className="text-[11px] uppercase tracking-[0.2em]">
            {t.hero.scroll}
          </span>

          <FiChevronsDown
            size={22}
            className="animate-bounce"
          />
        </a>
      </motion.div>
    </section>
  );
}