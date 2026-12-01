"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const wires = [
  "M120,140 H200",
  "M360,140 C410,140 410,48 460,48",
  "M360,140 H460",
  "M360,140 C410,140 410,232 460,232",
  "M640,48 C700,48 700,140 740,140",
  "M640,140 H740",
  "M640,232 C700,232 700,140 740,140",
];

const boxes = [
  { x: 0, y: 110, w: 120, h: 60, label: "CLIENT", sub: "Next.js" },
  { x: 200, y: 110, w: 160, h: 60, label: "API GATEWAY", sub: "Auth · Rate limits", accent: true },
  { x: 460, y: 20, w: 180, h: 56, label: "AUTH SERVICE", sub: "Spring Boot" },
  { x: 460, y: 112, w: 180, h: 56, label: "LEDGER SERVICE", sub: "Laravel" },
  { x: 460, y: 204, w: 180, h: 56, label: "NOTIFICATIONS", sub: "PHP" },
  { x: 740, y: 110, w: 140, h: 60, label: "DATABASE", sub: "PostgreSQL", accent: true },
];

export default function ArchitectureDiagram() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only feature detection after mount
    setAnimated(!reduced);
  }, []);

  return (
    <svg
      className="diagram"
      viewBox="0 0 900 280"
      role="img"
      aria-label="Simplified schematic of a core banking system: a client application connects through an API gateway to authentication, ledger, and notification services, all backed by a shared database."
    >
      {wires.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          className="wire"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      {animated &&
        wires.map((d, i) => (
          <circle key={`pulse-${d}`} r="3" className="pulse">
            <animateMotion
              dur={`${2.4 + (i % 3) * 0.6}s`}
              repeatCount="indefinite"
              path={d}
              begin={`${i * 0.3}s`}
            />
          </circle>
        ))}

      {boxes.map((b, i) => (
        <motion.g
          key={b.label}
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.25 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={6}
            className={`box${b.accent ? " accent" : ""}`}
          />
          <text x={b.x + 14} y={b.y + 26} className="label-strong">
            {b.label}
          </text>
          <text x={b.x + 14} y={b.y + 42}>
            {b.sub}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}
