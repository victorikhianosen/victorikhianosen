"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RevealGroup, RevealItem } from "./Reveal";
import BlobField from "./BlobField";

const categories = [
  {
    n: "01",
    title: "Backend & APIs",
    desc: "Services and integrations other teams build on top of.",
    tools: ["Java", "Spring Boot", "PHP", "Laravel", "REST APIs", "Microservices"],
  },
  {
    n: "02",
    title: "Frontend",
    desc: "Dashboards and interfaces for daily operations.",
    tools: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Bootstrap"],
  },
  {
    n: "03",
    title: "Data & storage",
    desc: "Schema design and query tuning.",
    tools: ["MySQL", "PostgreSQL", "OracleDB"],
  },
  {
    n: "04",
    title: "Infrastructure",
    desc: "Deployment, uptime, and release pipelines.",
    tools: ["Linux", "Nginx", "Apache", "Git", "CI/CD"],
  },
];

export default function Stack() {
  const [active, setActive] = useState(0);
  const current = categories[active];

  return (
    <section id="stack" className="has-blobs">
      <BlobField />
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">01</span>
          Technical Stack
        </div>
        <h2 className="heading">
          A toolkit built for <span className="accent">systems that handle money.</span>
        </h2>

        <div className="stack-wrap">
          <div className="stack-tabs">
            {categories.map((c, i) => (
              <button
                key={c.n}
                type="button"
                className={`stack-tab${i === active ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                {i === active && (
                  <motion.span
                    layoutId="stack-tab-pill"
                    className="stack-tab-pill"
                    transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  />
                )}
                <span className="stack-tab-label">{c.title}</span>
              </button>
            ))}
          </div>

          <div className="stack-panel-frame">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.n}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="stack-panel-head">
                  <span className="n">{current.n}</span>
                  <h3>{current.title}</h3>
                </div>
                <p className="stack-panel-desc">{current.desc}</p>

                <RevealGroup className="stack-tools" stagger={0.04}>
                  {current.tools.map((t) => (
                    <RevealItem key={t} style={{ display: "inline-block" }}>
                      <span>{t}</span>
                    </RevealItem>
                  ))}
                </RevealGroup>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
