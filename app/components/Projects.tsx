"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Tilt from "./Tilt";

const projects = [
  {
    n: "01",
    category: "Dashboard",
    color: "var(--cyan)",
    title: "Core Banking Admin Dashboard",
    body: "A Next.js operations dashboard for Rex Microfinance Bank, backed by secure internal APIs handling accounts, transactions, and reporting.",
    tags: ["Next.js", "REST APIs", "Fintech"],
  },
  {
    n: "02",
    category: "Lending",
    color: "var(--violet)",
    title: "Rex Credit",
    body: "A loan application platform for businesses, with secure internet-banking integrations for account verification and transaction management.",
    tags: ["Laravel", "Next.js", "Loans"],
  },
  {
    n: "03",
    category: "Platform",
    color: "var(--ink-dim)",
    title: "CashMatrix & Asset Matrix",
    body: "Backend services for the CashMatrix fintech platform, plus a bulk-operations tool that automated high-volume manual processes.",
    tags: ["Laravel", "MySQL", "PostgreSQL"],
  },
  {
    n: "04",
    category: "USSD",
    color: "var(--cyan)",
    title: "USSD Applications",
    body: "USSD solutions for banks and service platforms including LAPO MFB, BAXI, and Zowasel — built for high availability under heavy load.",
    tags: ["PHP", "USSD", "High Availability"],
  },
  {
    n: "05",
    category: "Banking",
    color: "var(--violet)",
    title: "Internet Banking System",
    body: "A secure internet banking system pairing a hardened API layer with a customer-facing dashboard for day-to-day account operations.",
    tags: ["API Security", "Dashboard"],
  },
  {
    n: "06",
    category: "Infrastructure",
    color: "var(--ink-dim)",
    title: "SMS Infrastructure",
    body: "Messaging infrastructure delivering transactional and notification SMS across multiple fintech products at scale.",
    tags: ["Infrastructure", "Scale"],
  },
];

export default function Projects() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const distance = track.scrollWidth - window.innerWidth + 96;
      gsap.to(track, {
        x: -Math.max(distance, 0),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
        },
      });
    }, outer);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="projects-pin-outer" ref={outerRef}>
      <div className="projects-sticky">
        <div className="wrap projects-head">
          <div className="eyebrow">
            <span className="num">03</span>
            Selected Projects
          </div>
          <h2 className="heading">
            Systems <span className="accent">in production.</span>
          </h2>
          <p className="scroll-hint">Scroll to explore →</p>
        </div>

        <div className="projects-track" ref={trackRef}>
          {projects.map((p) => (
            <Tilt className="project-card glass" key={p.n} max={6}>
              <div className="project-card-head">
                <span className="n">{p.n}</span>
                <span
                  className="project-category"
                  style={{ "--category-color": p.color } as CSSProperties}
                >
                  <span className="dot" />
                  {p.category}
                </span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="tag-line">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
