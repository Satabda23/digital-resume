
export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Projects", href: "#projects" },
  { label: "Architecture", href: "#architecture" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const LOGO_CONFIG = {
  SRC: "/images/logo.png",
  ALT_SUFFIX: "Logo",
  WIDTH: 108,
  HEIGHT: 36,
  HOME_HREF: "#",
} as const;

export const EMAIL_CONFIG = {
  DEFAULT_SUBJECT: "Portfolio Inquiry / Discussion",
  BODY_TEMPLATE: (name: string): string =>
    `Hi ${name},\n\nI came across your portfolio and would like to connect regarding...`,
  COPIED_FEEDBACK_DURATION_MS: 2200,
  TOOLTIP: "Open in Gmail (also copies address to clipboard)",
} as const;

export const NAV_UI_TEXT = {
  EMAIL_BUTTON_DEFAULT: "✉ Open Gmail",
  EMAIL_BUTTON_SUCCESS: "✓ Opened & Copied",
  RESUME_BUTTON: "📄 Resume",
  THEME_LIGHT_ICON: "☀️",
  THEME_DARK_ICON: "🌙",
  HAMBURGER_OPEN_ICON: "✕",
  HAMBURGER_CLOSED_ICON: "☰",
  ARIA: {
    PRIMARY_NAV: "Primary navigation",
    MOBILE_NAV: "Mobile navigation",
    THEME_TOGGLE: "Toggle theme mode",
    MOBILE_MENU: "Toggle mobile menu",
    HOME: "Home",
  },
} as const;

export const buildGmailComposeUrl = (
  email: string,
  subject: string,
  body: string
): string => {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    tf: "1",
    to: email,
    su: subject,
    body: body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
};
