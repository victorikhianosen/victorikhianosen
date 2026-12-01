"use client";

import { RevealGroup, RevealItem } from "./Reveal";
import BlobField from "./BlobField";
import Magnetic from "./Magnetic";

export default function Contact() {
  return (
    <section id="contact" style={{ borderBottom: "none" }}>
      <div className="wrap">
        <RevealGroup>
          <RevealItem className="contact-panel glass">
            <BlobField />
            <div className="code-eyebrow" style={{ justifyContent: "center" }}>
              <span className="kw">status</span>:{" "}
              <span className="str">&quot;open to work&quot;</span>
            </div>

            <h2 className="contact-title">
              Let&apos;s build something <span className="accent">reliable.</span>
            </h2>

            <p className="contact-lede">
              Open to senior engineering roles and select consulting work
              on fintech and core banking systems.
            </p>

            <Magnetic strength={0.3}>
              <a href="mailto:victorikhianosen@gmail.com" className="btn-neon">
                victorikhianosen@gmail.com
              </a>
            </Magnetic>

            <div className="contact-links">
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
              <span>+234 703 327 4155</span>
              <span>Lagos, Nigeria</span>
            </div>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
