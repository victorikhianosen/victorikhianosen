"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealGroup, RevealItem } from "./Reveal";
import Tilt from "./Tilt";
import BlobField from "./BlobField";

const roles = [
  {
    title: "Software Engineer",
    company: "Rex Microfinance Bank Ltd",
    date: "June 2025 — Present",
    body: "Building the Core Banking Admin Dashboard in Next.js and the backend APIs that power it and the bank's internet banking system. Designed Rex Credit, a loan application platform for businesses, and lead the secure API integrations connecting it to core banking services.",
    tags: ["Next.js", "Laravel", "REST APIs", "MySQL"],
  },
  {
    title: "Software Engineer",
    company: "GGT Connect",
    date: "Sept 2024 — Present",
    body: "Own the backend systems powering fintech platforms CashMatrix and DWMFB — designing scalable services on Laravel, MySQL, and PostgreSQL, and building the Asset Matrix Bulk Platform to automate manual operations. Run CI/CD pipelines and manage the Linux infrastructure these services deploy to.",
    tags: ["Laravel", "PostgreSQL", "MySQL", "CI/CD", "Linux"],
  },
  {
    title: "Full Stack Developer",
    company: "Novaji Introserve",
    date: "Jan 2020 — Sept 2024",
    body: "Built and maintained the company's web platform and RESTful API end to end — PHP and MySQL on the backend, user-facing features on the front — while partnering with designers and the marketing team on performance and SEO.",
    tags: ["PHP", "MySQL", "REST APIs", "SEO"],
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        glowRef.current,
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        },
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="has-blobs">
      <BlobField />
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">02</span>
          Experience
        </div>
        <h2 className="heading">Where I&apos;ve built.</h2>

        <div className="timeline" ref={containerRef}>
          <div className="timeline-track">
            <div className="timeline-glow" ref={glowRef} />
          </div>

          <RevealGroup stagger={0.12}>
            {roles.map((role) => (
              <RevealItem key={role.company} className="timeline-item">
                <span className="timeline-dot" />
                <Tilt className="timeline-card glass" max={4}>
                  <div className="timeline-head">
                    <h3>
                      {role.title} ·{" "}
                      <span className="company">{role.company}</span>
                    </h3>
                    <span className="timeline-date">{role.date}</span>
                  </div>
                  <p className="body">{role.body}</p>
                  <div className="tag-line">
                    {role.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </Tilt>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
