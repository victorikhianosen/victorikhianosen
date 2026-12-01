"use client";

import { motion, useReducedMotion } from "motion/react";

export default function Footer() {
  const reduced = useReducedMotion();

  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <span>© 2026 Victor Ikhianosen</span>
        <motion.a
          href="#top"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Back to top{" "}
          <motion.span
            style={{ display: "inline-block" }}
            animate={reduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            ↑
          </motion.span>
        </motion.a>
      </div>
    </footer>
  );
}
