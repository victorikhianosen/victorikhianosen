"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
];

export default function Home() {
  const [active, setActive] = useState("#about");
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const sections = sectionsRef.current.filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive("#" + entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="shell">
      <header className="sidebar">
        <div>
          <h1>
            <a href="#top">Victor Ikhianosen</a>
          </h1>
          <p className="role">Software Engineer</p>
          <p className="tagline">
            I build secure, scalable fintech systems and core banking
            platforms.
          </p>
        </div>
        <nav className="nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? "active" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="socials">
          <a
            href="https://github.com/victorikhianosen"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com/victorkhianosen"
            target="_blank"
            rel="noreferrer"
          >
            Twitter
          </a>
          <a href="mailto:victorikhianosen@gmail.com">Email</a>
        </div>
      </header>

      <main id="top">
        <section id="about" ref={(el) => { sectionsRef.current[0] = el; }}>
          <h2 className="section-heading">
            <span className="eyebrow">Get to know me</span>
            <span className="title">About</span>
          </h2>
          <div className="about-copy">
            <p>
              Hi there! I&apos;m Victor, a software engineer building secure,
              scalable fintech systems and core banking platforms. I have
              strong experience designing and integrating high-performance
              APIs, administrative dashboards, and financial applications
              using Next.js and Laravel.
            </p>
            <p>
              I&apos;ve delivered robust fintech applications, including loan
              platforms, internet banking systems, and USSD solutions,
              designed for high availability, scalability, and seamless
              service integration. My focus stays on system architecture,
              performance optimization, and reliable transaction processing.
            </p>
            <p>
              Currently, I&apos;m a Software Engineer at Rex Microfinance
              Bank Ltd, where I build core banking dashboards and internet
              banking systems, and at GGT Connect, where I design backend
              systems powering fintech platforms.
            </p>
            <p>
              I&apos;m also pursuing an M.Sc. in Cyber Security at Ladoke
              Akintola University of Technology, deepening my focus on
              building systems that are not just functional, but secure by
              design.
            </p>
          </div>
        </section>

        <section id="experience" ref={(el) => { sectionsRef.current[1] = el; }}>
          <h2 className="section-heading">
            <span className="eyebrow">Where I&apos;ve worked</span>
            <span className="title">Experience</span>
          </h2>
          <article className="entry">
            <div className="date">June 2025 — Present</div>
            <div>
              <h3>Software Engineer · Rex Microfinance Bank Ltd</h3>
              <p>
                Built a Core Banking Admin Dashboard using Next.js to
                streamline banking operations, and developed the backend
                APIs powering it and other internal banking services.
                Designed and implemented Rex Credit, a loan application
                platform for businesses, and built and maintained the
                Internet Banking system, including its secure API
                integrations. Collaborated with stakeholders to deliver
                scalable financial solutions.
              </p>
              <div className="tags">
                <span>Next.js</span>
                <span>Laravel</span>
                <span>REST APIs</span>
                <span>MySQL</span>
              </div>
            </div>
          </article>
          <article className="entry">
            <div className="date">Sept 2024 — Present</div>
            <div>
              <h3>Software Engineer · GGT Connect</h3>
              <p>
                Developed and maintained APIs powering fintech platforms such
                as CashMatrix and DWMFB, and designed scalable backend
                systems using Laravel, MySQL, and PostgreSQL. Built the Asset
                Matrix Bulk Platform to improve automation and operations,
                implemented CI/CD pipelines for reliable deployments, and
                optimized database queries for scalability. Managed Linux
                servers to ensure system reliability and security.
              </p>
              <div className="tags">
                <span>Laravel</span>
                <span>PostgreSQL</span>
                <span>MySQL</span>
                <span>CI/CD</span>
                <span>Linux</span>
              </div>
            </div>
          </article>
          <article className="entry">
            <div className="date">Jan 2020 — Sept 2024</div>
            <div>
              <h3>Full Stack Developer · Novaji Introserve</h3>
              <p>
                Developed and maintained the company website and its RESTful
                API, implementing new features and integrating back-end
                functionality with PHP and MySQL to support dynamic content.
                Collaborated with designers and stakeholders on
                user-friendly interfaces, tested and debugged across
                browsers and devices, and worked with the marketing team on
                SEO strategies to improve search engine rankings.
              </p>
              <div className="tags">
                <span>PHP</span>
                <span>MySQL</span>
                <span>REST APIs</span>
                <span>SEO</span>
              </div>
            </div>
          </article>
        </section>

        <section id="projects" ref={(el) => { sectionsRef.current[2] = el; }}>
          <h2 className="section-heading">
            <span className="eyebrow">What I&apos;ve built</span>
            <span className="title">Projects</span>
          </h2>
          <article className="project">
            <div>
              <h3>Core Banking Admin Dashboard</h3>
              <p>
                Admin dashboard built with Next.js to streamline core banking
                operations for Rex Microfinance Bank, backed by a set of
                secure internal APIs.
              </p>
              <div className="tags">
                <span>Next.js</span>
                <span>REST APIs</span>
              </div>
            </div>
            <div className="preview">Core Banking Dashboard</div>
          </article>
          <article className="project">
            <div>
              <h3>Rex Credit</h3>
              <p>
                Loan application platform for businesses, with a secure
                internet banking integration for seamless account and
                transaction management.
              </p>
              <div className="tags">
                <span>Next.js</span>
                <span>Laravel</span>
                <span>API Security</span>
              </div>
            </div>
            <div className="preview">Rex Credit</div>
          </article>
          <article className="project">
            <div>
              <h3>CashMatrix &amp; Asset Matrix Bulk Platform</h3>
              <p>
                Fintech platforms and a bulk operations tool built to
                improve automation across services, with backend APIs
                designed for scale.
              </p>
              <div className="tags">
                <span>Laravel</span>
                <span>MySQL</span>
                <span>PostgreSQL</span>
              </div>
            </div>
            <div className="preview">Asset Matrix</div>
          </article>
          <article className="project">
            <div>
              <h3>USSD Applications</h3>
              <p>
                USSD solutions built for multiple fintech and service
                platforms, including LAPO MFB, BAXI, and Zowasel, designed
                for high availability at scale.
              </p>
              <div className="tags">
                <span>PHP</span>
                <span>REST APIs</span>
                <span>Fintech</span>
              </div>
            </div>
            <div className="preview">USSD Platforms</div>
          </article>
        </section>

        <section id="education" ref={(el) => { sectionsRef.current[3] = el; }}>
          <h2 className="section-heading">
            <span className="eyebrow">Academic background</span>
            <span className="title">Education</span>
          </h2>
          <article className="entry">
            <div className="date">2025</div>
            <div>
              <h3>M.Sc. in Cyber Security (In View)</h3>
              <p>Ladoke Akintola University of Technology, Ogbomoso, Oyo State, Nigeria</p>
            </div>
          </article>
          <article className="entry">
            <div className="date">2022</div>
            <div>
              <h3>National Youth Service Corps</h3>
              <p>Lagos, Nigeria</p>
            </div>
          </article>
          <article className="entry">
            <div className="date">2020</div>
            <div>
              <h3>B.Tech in Agricultural Extension and Rural Development</h3>
              <p>Ladoke Akintola University of Technology, Ogbomoso, Oyo State, Nigeria</p>
            </div>
          </article>
          <article className="entry">
            <div className="date">2012</div>
            <div>
              <h3>West African Examinations Council</h3>
              <p>Stepforward College, Okokomaiko, Lagos State, Nigeria</p>
            </div>
          </article>
        </section>

        <section
          id="certifications"
          ref={(el) => { sectionsRef.current[4] = el; }}
        >
          <h2 className="section-heading">
            <span className="eyebrow">Keeping sharp</span>
            <span className="title">Certifications</span>
          </h2>
          <div className="writing">
            <span className="year">Cert</span>
            <h3>ICT Essentials</h3>
          </div>
          <div className="writing">
            <span className="year">Cert</span>
            <h3>Project Management</h3>
          </div>
          <div className="writing">
            <span className="year">Cert</span>
            <h3>Human Resource Management</h3>
          </div>
          <div className="writing">
            <span className="year">Cert</span>
            <h3>Customer Relationship Management</h3>
          </div>
          <div className="writing">
            <span className="year">Cert</span>
            <h3>Human Safety, Security and Environment</h3>
          </div>
        </section>
      </main>
    </div>
  );
}
