"use client";
import { useEffect, useState } from "react";
import { useTheme } from "../ThemeContext";
import { NAV_LINKS } from "@/utils/Ui-constants/navbar";
export default function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" aria-label="Saptapda Hazarika home" className="brand">
          <span className="brand-wordmark">SH<span className="accent">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button onClick={onOpenResume} className="nav-resume">
            Résumé ↗
          </button>
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <span className="theme-label">{theme === "dark" ? "Light" : "Dark"}</span>
            <svg className="theme-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {theme === "dark" ? (
                <>
                  <circle cx="16" cy="16" r="6" fill="currentColor" stroke="none" />
                  <path d="M16 2v5m0 18v5M2 16h5m18 0h5M6 6l3.5 3.5m13 13L26 26M6 26l3.5-3.5m13-13L26 6" />
                </>
              ) : (
                <path d="M27 19A12 12 0 0 1 13 5a12 12 0 1 0 14 14Z" />
              )}
            </svg>
          </button>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            <span className={open ? "hamburger is-open" : "hamburger"}><i /><i /><i /></span>
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav container"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
