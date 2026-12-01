"use client";

import { RevealGroup, RevealItem } from "./Reveal";
import ArchitectureDiagram from "./ArchitectureDiagram";
import BlobField from "./BlobField";
import Tilt from "./Tilt";

const principles = [
  {
    n: "01",
    title: "Secure by design",
    body: "Authentication, data flow, and API boundaries are built with that assumption from the first design decision, not bolted on after.",
  },
  {
    n: "02",
    title: "Reliability over cleverness",
    body: "Transaction processing has to be correct under pressure — explicit, well-tested logic beats shortcuts that are hard to reason about later.",
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className="has-blobs">
      <BlobField />
      <div className="wrap">
        <div className="eyebrow">
          <span className="num">04</span>
          System Architecture
        </div>
        <h2 className="heading">
          How the <span className="accent">systems</span> fit together.
        </h2>

        <div className="arch-grid">
          <RevealGroup>
            <RevealItem className="arch-copy">
              <p>
                A representative shape of the systems I build: a client
                application behind an API gateway, routing into focused
                services for authentication, ledger operations, and
                notifications — each independently deployable, all backed
                by a shared database layer.
              </p>
              {principles.map((p) => (
                <div className="arch-principle" key={p.n}>
                  <span className="n">{p.n}</span>
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </div>
              ))}
            </RevealItem>
          </RevealGroup>

          <RevealGroup>
            <RevealItem>
              <Tilt className="diagram-panel glass" max={5}>
                <ArchitectureDiagram />
              </Tilt>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
