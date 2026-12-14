"use client";
import { useRef } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import ParallaxPortrait from "./ParallaxPortrait";

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const heroRef = useRef<HTMLElement | null>(null);
  return (
    <section className="intro container" id="top" ref={heroRef}>
      <div>
        <p className="role">Full stack &amp; mobile engineer</p>
        <h1>
          Saptapda Hazarika<span className="accent">.</span>
        </h1>
        <p className="bio">
          I build web and mobile apps for schools, city services and air quality
          monitoring.
        </p>
        <div className="availability">
          <span className="hero-status-dot" />
          {PORTFOLIO_DATA.personal.status}
        </div>
        <button className="mobile-resume" onClick={onOpenResume}>
          Résumé ↗
        </button>
      </div>
      <ParallaxPortrait containerRef={heroRef} />
    </section>
  );
}
