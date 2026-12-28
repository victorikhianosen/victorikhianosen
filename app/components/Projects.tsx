"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Tilt from "./Tilt";

type Project = {
  n: string;
  category: string;
  color: string;
  title: string;
  body: string;
  tags: string[];
  url?: string;
  apiUrl?: string;
};

const projects: Project[] = [
  {
    n: "01",
    category: "Dashboard",
    color: "var(--cyan)",
    title: "Rex Africa Core Banking",
    body: "A Laravel operations dashboard for Rex Microfinance Bank, backed by secure internal APIs handling accounts, transactions, and reporting.",
    tags: ["Laravel", "Spring Boot", "REST APIs", "Fintech"],
    url: "https://rexcore-hq.rexmfbank.com/login",
  },
  {
    n: "02",
    category: "Banking",
    color: "var(--violet)",
    title: "Rex Africa Internet Banking",
    body: "A secure internet banking system pairing a hardened API layer with a customer-facing dashboard for day-to-day account operations.",
    tags: ["API Security", "Dashboard"],
    url: "https://ibank.rexmfbank.com/login",
  },
  {
    n: "03",
    category: "Lending",
    color: "var(--violet)",
    title: "Rex Credit",
    body: "A loan application platform for businesses, with secure internet-banking integrations for account verification and transaction management.",
    tags: ["Laravel", "Spring Boot", "Loans"],
  },
  {
    n: "04",
    category: "Platform",
    color: "var(--ink-dim)",
    title: "CashMatrix & Asset Matrix",
    body: "Backend services for the CashMatrix fintech platform, plus a bulk-operations tool that automated high-volume manual processes.",
    tags: ["Laravel", "MySQL", "PostgreSQL"],
  },
  {
    n: "05",
    category: "USSD",
    color: "var(--cyan)",
    title: "USSD Applications",
    body: "USSD solutions for banks and service platforms including LAPO MFB, BAXI, and Zowasel — built for high availability under heavy load.",
    tags: ["PHP", "USSD", "High Availability"],
  },
  {
    n: "06",
    category: "Infrastructure",
    color: "var(--ink-dim)",
    title: "SMS Infrastructure",
    body: "Messaging infrastructure delivering transactional and notification SMS across multiple fintech products at scale.",
    tags: ["Spring Boot", "Infrastructure", "Scale"],
    url: "https://smstrix.paysorta.com/",
  },
  {
    n: "07",
    category: "Affiliate",
    color: "var(--cyan)",
    title: "Rex Ambassador Platform",
    body: "An ambassador/referral platform for Rex Africa, pairing a management dashboard with a dedicated API for tracking ambassadors, referrals, and payouts.",
    tags: ["Next.js", "Laravel", "REST APIs"],
    url: "https://ambassadors.rexafrica.com",
    apiUrl: "https://ambassadors.api.rexafrica.com",
  },
  {
    n: "08",
    category: "BaaS",
    color: "var(--violet)",
    title: "Rex Partner",
    body: "A Banking-as-a-Service partner portal for Rex Microfinance Bank, letting partners integrate and manage banking services through a dedicated client app.",
    tags: ["Spring Boot", "BaaS", "REST APIs", "Fintech"],
    url: "https://partners.rexmfbank.com/",
  },
  {
    n: "09",
    category: "CRM",
    color: "var(--cyan)",
    title: "Rex BRM",
    body: "A Business Relationship Management dashboard for Rex Microfinance Bank, built on Laravel to help relationship managers track clients, accounts, and engagement.",
    tags: ["Laravel", "REST APIs", "Dashboard"],
    url: "https://rex-brm.rexmfbank.com/",
  },
  {
    n: "10",
    category: "Core Banking",
    color: "var(--violet)",
    title: "Renacquire Core Banking",
    body: "A core banking application for Renacquire, with a dedicated API, an admin dashboard, and an internet banking portal for customer account access.",
    tags: ["Laravel", "Next.js", "REST APIs"],
    url: "https://renacquire.app/login",
  },
];

export default function Projects() {
  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const outer = outerRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!outer || !sticky || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const getMax = () =>
      Math.max(track.scrollWidth - window.innerWidth + 96, 0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: outer,
        start: "top top",
        end: () => "+=" + getMax(),
        pin: sticky,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(track, { x: -self.progress * getMax() });
        },
      });
    }, outer);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section id="projects" className="projects-pin-outer" ref={outerRef}>
      <div className="projects-sticky" ref={stickyRef}>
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
              {(p.url || p.apiUrl) && (
                <div className="project-links">
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View live →
                    </a>
                  )}
                  {p.apiUrl && (
                    <a
                      href={p.apiUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      API →
                    </a>
                  )}
                </div>
              )}
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
