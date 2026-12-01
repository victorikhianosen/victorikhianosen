"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const navItems = [
  { href: "#stack", label: "Stack", idx: "01" },
  { href: "#experience", label: "Experience", idx: "02" },
  { href: "#projects", label: "Projects", idx: "03" },
  { href: "#architecture", label: "Architecture", idx: "04" },
];

export default function Nav() {
  const [active, setActive] = useState("#stack");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive("#" + entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="nav-dock">
        <div className="nav-pill glass">
          <a href="#top" className="nav-mark">
            <span className="dot" />
            VI
          </a>
          <div className="nav-links">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={active === item.href ? "active" : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a href="#contact" className="nav-cta">
            Contact
          </a>
          <button
            type="button"
            className={`nav-burger ${open ? "is-open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {[...navItems, { href: "#contact", label: "Contact", idx: "05" }].map(
              (item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.4 }}
                >
                  <span className="idx">{item.idx}</span>
                  {item.label}
                </motion.a>
              ),
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
