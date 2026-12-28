import "../background.css";

import { useEffect, useState, type CSSProperties } from "react";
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
  ["col-start-3 row-start-2", "col-start-2 row-start-2"],
  ["col-start-5 row-start-2", "col-start-5 row-start-3"],
  ["col-start-2 row-start-4", "col-start-3 row-start-4"],
  ["col-start-4 row-start-3", "col-start-4 row-start-4"],
  ["col-start-5 row-start-5", "col-start-3 row-start-5"],
];

const FADE_MS = 800;
const HOLD_MS = 1300;

// Map a four-by-four set of cells around the copy in either phone orientation.
function freeCell(occupied: number[], random: number, replacing?: number) {
  const remaining = occupied.filter((cell) => cell !== replacing);
  const upper = remaining.filter((cell) => cell < 8).length;
  const lower = remaining.length - upper;
  const available = Array.from({ length: 16 }, (_, i) => i).filter(
    (i) => !occupied.includes(i) && (i < 8 ? upper : lower) < 3,
  );
  return available[Math.floor(random * available.length)];
}

function mobilePosition(cell: number) {
  const row = Math.floor(cell / 4);
  return {
    "--cell-column": cell % 4,
    "--cell-row": row,
    "--portrait-row": [2, 3, 8, 9][row],
  } as CSSProperties;
}

export default function HeroBackground() {
  const [slots, setSlots] = useState(() => {
    const occupied: number[] = [];
    return POSITIONS.map((_, iconIndex) => {
      const cell = freeCell(occupied, Math.random());
      occupied.push(cell);
      return { iconIndex, positionIndex: 0, cell };
    });
  });
  const [fadingSlot, setFadingSlot] = useState<number | null>(null);

  useEffect(() => {
    const animationPreference = window.matchMedia(
      "(prefers-reduced-motion: no-preference)",
    );
    let nextSlot = 0;
    let nextIcon = POSITIONS.length;
    let timer: ReturnType<typeof setTimeout>;
    let frame: number;

    function queueSwap() {
      timer = setTimeout(() => {
        setFadingSlot(nextSlot);

        timer = setTimeout(() => {
          const slotToReplace = nextSlot;
          const iconIndex = nextIcon;
          const random = Math.random();
          setSlots((current) => {
            const cell = freeCell(current.map((slot) => slot.cell), random, current[slotToReplace].cell);
            return current.map((slot, index) =>
              index === slotToReplace
                ? { iconIndex, positionIndex: 1 - slot.positionIndex, cell }
                : slot,
            );
          });

          nextSlot = (nextSlot + 1) % POSITIONS.length;
          nextIcon = (nextIcon + 1) % TECHNOLOGIES.length;
          frame = requestAnimationFrame(() => setFadingSlot(null));
          queueSwap();
        }, FADE_MS);
      }, HOLD_MS);
    }

    function syncAnimation() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      setFadingSlot(null);
      if (animationPreference.matches) queueSwap();
    }

    syncAnimation();
    animationPreference.addEventListener("change", syncAnimation);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      animationPreference.removeEventListener("change", syncAnimation);
    };
  }, []);

  return (
    <div className="hero-tech" aria-hidden="true">
      <div className="hero-grid" />
      <div className="hero-icon-grid">
        {slots.map(({ iconIndex, positionIndex, cell }, index) => {
          const { icon: Icon, label } = TECHNOLOGIES[iconIndex];
          const visibility = fadingSlot === index ? "hidden" : "visible";

          return (
            <div
              key={index}
              style={mobilePosition(cell)}
              className={`${POSITIONS[index][positionIndex]} hero-tech-icon hero-tech-icon--${visibility} flex flex-col items-center justify-center gap-2`}
            >
              <Icon size={34} />
              <span className="text-xs">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
