"use client";
import { useRef } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import ParallaxPortrait from "./ParallaxPortrait";

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const heroRef = useRef<HTMLElement | null>(null);

  return (
    <section className="hero container" id="top" ref={heroRef}>
      <svg
        className="hero-facets"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <polygon points="0,580 940,210 670,800 0,800" fill="currentColor" opacity="0.025" />
        <polygon points="670,800 1010,0 1370,65 1200,800" fill="currentColor" opacity="0.025" />
        <path d="M0 580L940 210 670 800M750 300L1370 65 1200 800M1010 0L670 800M1290 280L1440 250" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.07" />
      </svg>
      <div className="hero-intro">
        <p>FULL STACK & MOBILE ENGINEER</p>
        <p>{PORTFOLIO_DATA.personal.status}</p>
      </div>
      <div className="hero-stage">
        <h1>
          Saptapda
          <span>
            Hazarika<span className="accent">.</span>
          </span>
        </h1>
        <p className="hero-bio">
          I build web and mobile systems for the people who depend on them.
        </p>
        <div className="hero-actions">
          <a className="text-link" href="#projects">
            Selected work <span aria-hidden="true">↗</span>
          </a>
          <button className="text-link muted" onClick={onOpenResume}>
            Résumé <span aria-hidden="true">↗</span>
          </button>
        </div>
        <ParallaxPortrait containerRef={heroRef} />
        <p className="hero-status-mobile">
          <span className="hero-status-dot" aria-hidden="true" />
          {PORTFOLIO_DATA.personal.status}
        </p>
      </div>
    </section>
  );
}
