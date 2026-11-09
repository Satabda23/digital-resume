"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "../ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setIstTime(formatted);
      } catch (e) {
        setIstTime("IST");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        backgroundColor:
          theme === "dark"
            ? "rgba(11, 15, 23, 0.85)"
            : "rgba(255, 255, 255, 0.85)",
        borderBottom: "1px solid var(--border-subtle)",
        transition: "background-color 0.2s ease",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
          gap: "1rem",
        }}
      >
        {/* Brand / Name & Status */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              background: "var(--surface-elevated)",
              border: "1px solid var(--border-strong)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "0.95rem",
              color: "var(--accent-primary)",
              letterSpacing: "-0.02em",
            }}
          >
            SH
          </div>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: "0.95rem",
                color: "var(--text-primary)",
                lineHeight: 1.2,
              }}
            >
              {PORTFOLIO_DATA.personal.name}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                fontSize: "0.72rem",
                color: "var(--text-tertiary)",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "#10b981",
                  display: "inline-block",
                }}
              />
              <span>Guwahati, IN {istTime && `(${istTime})`}</span>
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          style={{ display: "none", alignItems: "center", gap: "1.5rem" }}
          className="desktop-nav"
        >
          <a href="#projects" className="nav-link">
            Projects
          </a>
          <a href="#architecture" className="nav-link">
            Architecture
          </a>
          <a href="#experience" className="nav-link">
            Experience
          </a>
          <a href="#skills" className="nav-link">
            Skills
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>

        {/* Header Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          {/* Quick Copy Email */}
          <button
            type="button"
            onClick={copyEmail}
            title="Click to copy email address"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.4rem 0.75rem",
              fontSize: "0.78rem",
              fontWeight: 500,
              borderRadius: "6px",
              border: "1px solid var(--border-subtle)",
              background: "var(--surface-primary)",
              color: copied ? "#10b981" : "var(--text-secondary)",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            {copied ? "✓ Copied" : "✉ Copy Email"}
          </button>

          {/* ATS Resume Modal Trigger */}
          <button
            type="button"
            onClick={onOpenResume}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.4rem 0.75rem",
              fontSize: "0.78rem",
              fontWeight: 600,
              borderRadius: "6px",
              border: "1px solid var(--accent-primary)",
              background: "var(--accent-soft)",
              color: "var(--accent-primary)",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            📄 Resume
          </button>

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme mode"
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
            style={{
              width: "34px",
              height: "34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "6px",
              border: "1px solid var(--border-subtle)",
              background: "var(--surface-primary)",
              color: "var(--text-primary)",
              cursor: "pointer",
              fontSize: "0.9rem",
            }}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "34px",
              height: "34px",
              borderRadius: "6px",
              border: "1px solid var(--border-subtle)",
              background: "var(--surface-primary)",
              color: "var(--text-primary)",
              cursor: "pointer",
            }}
            className="mobile-hamburger"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            padding: "1rem 1.5rem",
            background: "var(--surface-primary)",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: "var(--text-primary)",
              fontWeight: 500,
              padding: "0.4rem 0",
            }}
          >
            Projects
          </a>
          <a
            href="#architecture"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: "var(--text-primary)",
              fontWeight: 500,
              padding: "0.4rem 0",
            }}
          >
            Architecture
          </a>
          <a
            href="#experience"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: "var(--text-primary)",
              fontWeight: 500,
              padding: "0.4rem 0",
            }}
          >
            Experience
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: "var(--text-primary)",
              fontWeight: 500,
              padding: "0.4rem 0",
            }}
          >
            Skills
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              color: "var(--text-primary)",
              fontWeight: 500,
              padding: "0.4rem 0",
            }}
          >
            Contact
          </a>
        </div>
      )}

      <style jsx>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-hamburger {
            display: none !important;
          }
        }
        .nav-link {
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color 0.15s ease;
        }
        .nav-link:hover {
          color: var(--accent-primary);
        }
      `}</style>
    </header>
  );
}
