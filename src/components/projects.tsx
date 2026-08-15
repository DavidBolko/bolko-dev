import portfolio from "../data.json";

import {
  FiDownload,
  FiExternalLink,
  FiImage,
} from "react-icons/fi";

import {
  FaAndroid,
  FaGithub,
  FaJava,
  FaReact,
} from "react-icons/fa";

import {
  SiCss,
  SiDotnet,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiTypescript,
} from "react-icons/si";

import type { IconType } from "react-icons";

import { useLanguage } from "../languageContext";
import { translations } from "../translations";

const techIcons: Record<string, IconType> = {
  Kotlin: SiKotlin,
  Android: FaAndroid,
  React: FaReact,
  TypeScript: SiTypescript,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  Java: FaJava,
  ".NET": SiDotnet,
};

export default function ProjectsSection() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="projects"
      className="border-t border-border bg-background"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <div className="mb-12">
          <p className="mb-3 text-sm text-primary">
            {t.projects.eyebrow}
          </p>

          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            {t.projects.title}
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.projects.map((project) => {
            const hasDemo =
              project.demo !== "#";

            const isDownload =
              project.demo.endsWith(".zip") ||
              project.demo.endsWith(".exe") ||
              project.demo.endsWith(".apk");

            const isWebsite =
              hasDemo && !isDownload;

            const hasSource =
              project.source &&
              project.source !== "#";

            const openDemo = () => {
              if (!isWebsite) {
                return;
              }

              window.open(
                project.demo,
                "_blank",
                "noopener,noreferrer",
              );
            };

            return (
              <article
                key={project.name}
                onClick={openDemo}
                onKeyDown={(event) => {
                  if (
                    isWebsite &&
                    (event.key === "Enter" ||
                      event.key === " ")
                  ) {
                    event.preventDefault();
                    openDemo();
                  }
                }}
                role={isWebsite ? "link" : undefined}
                tabIndex={isWebsite ? 0 : undefined}
                className={`
                  group flex h-full flex-col overflow-hidden
                  rounded-xl border border-border bg-surface
                  transition duration-300
                  hover:border-primary/40
                  ${
                    isWebsite
                      ? "cursor-pointer hover:-translate-y-1"
                      : ""
                  }
                `}
              >
                <div className="aspect-video overflow-hidden border-b border-border bg-background">
                  {project.img === "placeholder" ? (
                    <div className="flex h-full flex-col items-center justify-center gap-3 text-muted">
                      <div className="rounded-lg border border-border p-4">
                        <FiImage size={32} />
                      </div>

                      <span className="text-xs uppercase tracking-[0.2em]">
                        {t.projects.noPreview}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={`/projects/${project.img}`}
                      alt={project.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-medium">
                    {project.name}
                  </h3>

                  <p className="mt-3 leading-7 text-muted">
                    {project.desc[language]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map(
                      (technology) => {
                        const Icon =
                          techIcons[technology];

                        return (
                          <span
                            key={technology}
                            className="flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted"
                          >
                            {Icon && (
                              <Icon size={14} />
                            )}

                            {technology}
                          </span>
                        );
                      },
                    )}
                  </div>

                  <div className="mt-6 border-t border-border pt-5">
                    <div className="flex items-center gap-4">
                      {isWebsite && (
                        <span className="flex items-center gap-2 text-sm text-muted">
                          <FiExternalLink size={16} />
                          {t.projects.openProject}
                        </span>
                      )}

                      {isDownload && (
                        <a
                          href={project.demo}
                          download
                          onClick={(event) =>
                            event.stopPropagation()
                          }
                          className="flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
                        >
                          <FiDownload size={16} />
                          {t.projects.download}
                        </a>
                      )}

                      {hasSource && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) =>
                            event.stopPropagation()
                          }
                          className="flex items-center gap-2 text-sm text-muted transition hover:text-foreground"
                        >
                          <FaGithub size={16} />
                          {t.projects.source}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}