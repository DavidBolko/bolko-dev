import "../background.css";

import { useEffect, useRef, useState } from "react";

import { FaReact, FaJava, FaAngular, FaDocker, FaNodeJs, FaVuejs } from "react-icons/fa";

import {
  SiTypescript,
  SiSpringboot,
  SiPostgresql,
  SiKubernetes,
  SiPrisma,
  SiDotnet,
  SiTailwindcss,
  SiVite,
  SiKotlin,
  SiExpress,
  SiHono,
  SiNuxt,
  SiHtml5,
  SiCss,
  SiNextdotjs,
} from "react-icons/si";

const technologies = [
  { icon: FaReact, label: "React" },
  { icon: FaAngular, label: "Angular" },
  { icon: FaVuejs, label: "Vue" },
  { icon: SiTypescript, label: "TypeScript" },

  { icon: FaJava, label: "Java" },
  { icon: SiKotlin, label: "Kotlin" },
  { icon: SiSpringboot, label: "Spring Boot" },
  { icon: SiDotnet, label: ".NET" },

  { icon: FaNodeJs, label: "Node.js" },
  { icon: SiExpress, label: "Express" },
  { icon: SiHono, label: "Hono" },
  { icon: SiNuxt, label: "Nuxt" },
  { icon: SiNextdotjs, label: "Next" },

  { icon: SiPrisma, label: "Prisma" },
  { icon: SiPostgresql, label: "PostgreSQL" },

  { icon: FaDocker, label: "Docker" },
  { icon: SiKubernetes, label: "Kubernetes" },

  { icon: SiTailwindcss, label: "Tailwind CSS" },
  { icon: SiVite, label: "Vite" },

  { icon: SiHtml5, label: "HTML" },
  { icon: SiCss, label: "CSS" },
];

const positions = [
  "col-start-3 row-start-2",
  "col-start-5 row-start-2",
  "col-start-7 row-start-2",

  "col-start-4 row-start-4",
  "col-start-6 row-start-4",
  "col-start-8 row-start-4",

  "col-start-3 row-start-6",
  "col-start-5 row-start-6",
  "col-start-7 row-start-6",

  "col-start-4 row-start-7",
  "col-start-6 row-start-7",
  "col-start-8 row-start-7",
];

function shuffle<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function HeroBackground() {
  const initialTechnologies = shuffle(technologies);
  const initialPositions = shuffle(positions);

  const [visibleIcons, setVisibleIcons] = useState(
    initialTechnologies.slice(0, 5).map((technology, index) => ({
      ...technology,
      position: initialPositions[index],
    })),
  );

  const [fadingSlot, setFadingSlot] = useState<number | null>(null);
  const deck = useRef(initialTechnologies.slice(5));

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      const slotIndex = Math.floor(Math.random() * visibleIcons.length);

      setFadingSlot(slotIndex);

      timeout = setTimeout(() => {
        setVisibleIcons((current) => {
          if (deck.current.length === 0) {
            const currentlyVisible = new Set(current.map((item) => item.label));

            deck.current = shuffle(technologies.filter((technology) => !currentlyVisible.has(technology.label)));
          }

          const nextTechnology = deck.current.shift();

          if (!nextTechnology) {
            return current;
          }

          const next = [...current];

          const usedPositions = current.filter((_, index) => index !== slotIndex).map((item) => item.position);

          const availablePositions = positions.filter((position) => !usedPositions.includes(position) && position !== current[slotIndex].position);

          const newPosition = availablePositions[Math.floor(Math.random() * availablePositions.length)];

          next[slotIndex] = {
            ...nextTechnology,
            position: newPosition,
          };

          return next;
        });

        requestAnimationFrame(() => {
          setFadingSlot(null);
        });
      }, 800);
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [visibleIcons.length]);

  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[65%] lg:block">
      <div className="hero-grid absolute inset-0" />

      <div className="hero-icon-grid absolute inset-0">
        {visibleIcons.map(({ icon: Icon, label, position }, index) => (
          <div key={`${label}-${position}`} className={`${position} flex items-center justify-center`}>
            <div
              className={`
                  hero-tech-icon
                  flex flex-col items-center gap-2
                  text-center text-muted
                  ${fadingSlot === index ? "hero-tech-icon--hidden" : "hero-tech-icon--visible"}
                `}
            >
              <Icon size={48} />

              <span className="text-xs text-muted/40">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
