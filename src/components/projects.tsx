import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiDownload, FiGithub, FiMaximize2, FiX } from "react-icons/fi";
import { FaJava, FaReact, FaAndroid } from "react-icons/fa";
import { SiTypescript, SiDotnet, SiHtml5, SiCss, SiJavascript, SiKotlin } from "react-icons/si";
import portfolio from "../data.json";
import { useLanguage } from "../languageContext";
import { translations } from "../translations";
import type { IconType } from "react-icons";

const icons: Record<string, IconType> = {
  Java: FaJava, React: FaReact, Android: FaAndroid, TypeScript: SiTypescript,
  ".NET": SiDotnet, HTML: SiHtml5, CSS: SiCss, JavaScript: SiJavascript, Kotlin: SiKotlin,
};

type Project = (typeof portfolio.projects)[number];

function Artwork({ project }: { project: Project }) {
  const { language } = useLanguage();
  const t = translations[language].projects;
  const dialog = useRef<HTMLDialogElement>(null);
  if (!project.img) {
    return (
      <div className="project-art" aria-hidden="true">
        {project.type === "android" ? (
          <><div className="record" /><strong>Popshelf</strong></>
        ) : (
          <><div className="race-stripe" /><strong>Uncrashable</strong></>
        )}
      </div>
    );
  }
  const src = "/projects/" + project.img;
  const label = t.preview + " — " + project.name;
  return (
    <>
      <button className="project-art" type="button" aria-label={label} aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <img src={src} alt="" loading="lazy" />
        <span><FiMaximize2 /></span>
      </button>
      <dialog ref={dialog} aria-label={label} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()}><FiX /></button>
        <img src={src} alt={label} loading="lazy" />
      </dialog>
    </>
  );
}

function ProjectBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const backdrop = ref.current!;
    const items = Array.from(backdrop.parentElement!.querySelectorAll("article"));
    function update() {
      const middle = window.innerHeight / 2;
      const index = items.findIndex((item) => item.getBoundingClientRect().bottom > middle);
      setActive(index < 0 ? items.length - 1 : index);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="project-backdrop" aria-hidden="true">
      {portfolio.projects.map((project, index) => (
        <div key={project.name} data-active={index === active}
          className={"scene scene-" + (project.img ? project.type : project.type + "-poster")} />
      ))}
    </div>
  );
}

export default function ProjectsSection() {
  const { language } = useLanguage();
  const t = translations[language].projects;
  return (
    <section id="projects" aria-labelledby="projects-title">
      <ProjectBackdrop />
      <div className="page-width project-flow">
        {portfolio.projects.map((project, index) => {
          const download = project.demo?.startsWith("/");
          return (
            <article key={project.name} className={"project project-" + project.type}>
              {index === 0 && <h2 id="projects-title">{t.title}</h2>}
              <div className="project-info">
                <h3>{project.name}</h3>
                <p className="project-description">{project.desc[language]}</p>
                <ul className="project-stack">
                  {project.tech.map((name) => {
                    const Icon = icons[name];
                    return <li key={name}>{Icon && <Icon aria-hidden="true" />}{name}</li>;
                  })}
                </ul>
                <div className="project-links">
                  {project.demo && (
                    <a className="primary-link" href={project.demo} download={download}
                      target={download ? undefined : "_blank"} rel="noreferrer">
                      {download ? t.download : t.openProject}
                      {download ? <FiDownload /> : <FiArrowUpRight />}
                    </a>
                  )}
                  {project.source && (
                    <a className="text-link" href={project.source} target="_blank" rel="noreferrer">
                      <FiGithub /> {t.source} <FiArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
              <Artwork project={project} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
