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

const TECHNOLOGIES = [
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

const POSITIONS = [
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

const VISIBLE_COUNT = 5;
const HOLD_DURATION_MS = 1000;
const FADE_DURATION_MS = 800;

function shuffle<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function HeroBackground() {
  const [visibleIcons, setVisibleIcons] = useState(() => {
    const shuffledTechnologies = shuffle(TECHNOLOGIES);
    const shuffledPositions = shuffle(POSITIONS);

    return shuffledTechnologies.slice(0, VISIBLE_COUNT).map((technology, index) => ({
      ...technology,
      position: shuffledPositions[index],
    }));
  });

  const [fadingSlot, setFadingSlot] = useState<number | null>(null);
  const deck = useRef<typeof TECHNOLOGIES>([]);

  useEffect(() => {
    let cancelled = false;
    let holdTimeoutId: ReturnType<typeof setTimeout>;
    let fadeTimeoutId: ReturnType<typeof setTimeout>;
    let frameId: number;

    const runCycle = () => {
      holdTimeoutId = setTimeout(() => {
        if (cancelled) return;

        const slotIndex = Math.floor(Math.random() * VISIBLE_COUNT);
        setFadingSlot(slotIndex);

        fadeTimeoutId = setTimeout(() => {
          if (cancelled) return;

          setVisibleIcons((current) => {
            if (deck.current.length === 0) {
              const visibleLabels = new Set(current.map((item) => item.label));
              deck.current = shuffle(TECHNOLOGIES.filter((technology) => !visibleLabels.has(technology.label)));
            }

            const nextTechnology = deck.current.shift();
            if (!nextTechnology) return current;

            const usedPositions = current.filter((_, index) => index !== slotIndex).map((item) => item.position);
            const availablePositions = POSITIONS.filter(
              (position) => !usedPositions.includes(position) && position !== current[slotIndex].position,
            );
            const newPosition = availablePositions[Math.floor(Math.random() * availablePositions.length)];

            const next = [...current];
            next[slotIndex] = { ...nextTechnology, position: newPosition };
            return next;
          });

          frameId = requestAnimationFrame(() => {
            if (cancelled) return;
            setFadingSlot(null);
            runCycle();
          });
        }, FADE_DURATION_MS);
      }, HOLD_DURATION_MS);
    };

    runCycle();

    return () => {
      cancelled = true;
      clearTimeout(holdTimeoutId);
      clearTimeout(fadeTimeoutId);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[65%] lg:block">
      <div className="hero-grid absolute inset-0" />

      <div className="hero-icon-grid absolute inset-0">
        {visibleIcons.map(({ icon: Icon, label, position }, index) => (
          <div key={`${label}-${position}`} className={`${position} flex items-center justify-center`}>
            <div
              className={`hero-tech-icon flex flex-col items-center gap-2 text-center text-muted ${
                fadingSlot === index ? "hero-tech-icon--hidden" : "hero-tech-icon--visible"
              }`}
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