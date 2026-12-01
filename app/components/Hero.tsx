"use client";

import { motion } from "motion/react";
import ArchitectureDiagram from "./ArchitectureDiagram";
import BlobField from "./BlobField";
import Magnetic from "./Magnetic";
import Tilt from "./Tilt";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <BlobField />
      <div className="wrap hero-content">
        <div className="hero-grid">
          <div>
            <motion.div
              className="code-eyebrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <span className="kw">const</span> role ={" "}
              <span className="str">&quot;Senior Software Engineer&quot;</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.1 }}
            >
              Engineering the backbone
              <br />
              of <span className="accent">fintech.</span>
            </motion.h1>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              I&apos;m Victor Ikhianosen — I design and ship secure,
              high-availability backend systems and APIs for core banking,
              lending, and payment platforms, from architecture through to
              production.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              style={{ marginBottom: 0 }}
            >
              <Magnetic>
                <a href="#projects" className="btn-neon">
                  View selected work
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn-outline">
                  Start a conversation
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.35 }}
          >
            <Tilt className="hero-visual glass">
              <ArchitectureDiagram />
              <div className="hero-visual-caption">
                <span>System shape</span>
                <a href="#architecture">Full diagram →</a>
              </div>
            </Tilt>
          </motion.div>
        </div>

        <motion.div
          className="hero-panel-row"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          <div className="hero-panel">
            <span className="label">Currently</span>
            <span className="value">Rex Microfinance Bank Ltd</span>
          </div>
          <div className="hero-panel">
            <span className="label">Core stack</span>
            <span className="value">Laravel · Spring Boot · Next.js</span>
          </div>
          <div className="hero-panel">
            <span className="label">Based in</span>
            <span className="value">Lagos, Nigeria</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
