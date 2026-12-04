"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTheme } from "../ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import styles from "./Navbar.module.scss";
import {
  NAV_LINKS,
  LOGO_CONFIG,
  EMAIL_CONFIG,
  NAV_UI_TEXT,
  buildGmailComposeUrl,
} from "../../utils/Ui-constants/navbar";

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [opened, setOpened] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const gmailComposeUrl = buildGmailComposeUrl(
    PORTFOLIO_DATA.personal.email,
    EMAIL_CONFIG.DEFAULT_SUBJECT,
    EMAIL_CONFIG.BODY_TEMPLATE(PORTFOLIO_DATA.personal.name)
  );

  const handleEmailClick = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    }
    setOpened(true);
    setTimeout(() => {
      setOpened(false);
    }, EMAIL_CONFIG.COPIED_FEEDBACK_DURATION_MS);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        {/* Brand / Logo */}
        <div className={styles.brandWrapper}>
          <a
            href={LOGO_CONFIG.HOME_HREF}
            className={styles.brandLink}
            aria-label={NAV_UI_TEXT.ARIA.HOME}
          >
            <div className={styles.logoContainer}>
              <Image
                src={LOGO_CONFIG.SRC}
                alt={`${PORTFOLIO_DATA.personal.name} ${LOGO_CONFIG.ALT_SUFFIX}`}
                width={LOGO_CONFIG.WIDTH}
                height={LOGO_CONFIG.HEIGHT}
                priority
                className={styles.logoImage}
              />
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          className={styles.desktopNav}
          aria-label={NAV_UI_TEXT.ARIA.PRIMARY_NAV}
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions Section */}
        <div className={styles.actions}>
          {/* Direct Gmail Open & Copy Link Button */}
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleEmailClick}
            title={EMAIL_CONFIG.TOOLTIP}
            className={`${styles.emailBtn} ${opened ? styles.activeState : ""}`}
          >
            {opened
              ? NAV_UI_TEXT.EMAIL_BUTTON_SUCCESS
              : NAV_UI_TEXT.EMAIL_BUTTON_DEFAULT}
          </a>

          {/* ATS Resume Modal Trigger */}
          <button
            type="button"
            onClick={onOpenResume}
            className={styles.resumeBtn}
          >
            {NAV_UI_TEXT.RESUME_BUTTON}
          </button>

          {/* Dark / Light Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={NAV_UI_TEXT.ARIA.THEME_TOGGLE}
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} mode`}
            className={styles.themeToggleBtn}
          >
            <span className={styles.themeIcon}>
              {theme === "dark"
                ? NAV_UI_TEXT.THEME_LIGHT_ICON
                : NAV_UI_TEXT.THEME_DARK_ICON}
            </span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={NAV_UI_TEXT.ARIA.MOBILE_MENU}
            aria-expanded={mobileMenuOpen}
            className={styles.hamburgerBtn}
          >
            {mobileMenuOpen
              ? NAV_UI_TEXT.HAMBURGER_OPEN_ICON
              : NAV_UI_TEXT.HAMBURGER_CLOSED_ICON}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className={styles.mobileMenu}
          role="dialog"
          aria-label={NAV_UI_TEXT.ARIA.MOBILE_NAV}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={styles.mobileNavLink}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
