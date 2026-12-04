export interface ProjectCategoryConfig {
  readonly key: "all" | "civic" | "mobile" | "iot" | "web";
  readonly label: string;
}

export type ProjectTabKey =
  | "contributions"
  | "architecture"
  | "challenges"
  | "simulator";

export interface ProjectTabConfig {
  readonly key: ProjectTabKey;
  readonly label: string;
}

export const PROJECT_CATEGORIES: readonly ProjectCategoryConfig[] = [
  { key: "all", label: "All Projects" },
  { key: "civic", label: "Civic & Gov Tech" },
  { key: "mobile", label: "Mobile (React Native)" },
  { key: "iot", label: "Real-Time & IoT" },
  { key: "web", label: "Enterprise Web" },
] as const;

export const PROJECT_TABS: readonly ProjectTabConfig[] = [
  { key: "contributions", label: "Scope & Key Contributions" },
  { key: "architecture", label: "Architecture & System Design" },
  { key: "challenges", label: "Engineering Challenges" },
] as const;

export const PROJECTS_CONSTANTS = {
  SECTION_ID: "projects",
  HEADER: {
    TAG: "Featured Works & Production Engineering",
    TITLE: "Selected Production Systems",
    SUBTITLE:
      "Engineered across government administrative workflows, field mobility for civic corporations, and real-time sensor telemetry platforms.",
  },
  SEARCH: {
    PLACEHOLDER: "Search by tech (e.g. Redis, Expo, Next.js)...",
    CLEAR_ICON: "✕",
    CLEAR_ARIA: "Clear search query",
    EMPTY_MESSAGE:
      'No projects matched your search query. Try searching for "Next.js", "React Native", or "PostgreSQL".',
  },
  CARD: {
    CM_BADGE_KEYWORD: "CM",
    BADGE_PREFIX: "★",
    BULLET_SYMBOL: "▹",
    SIMULATOR_TAB_LABEL: "⚡ Live Interactive Demo",
    ARCHITECTURE_HEADING: "System Architecture Overview",
    CHALLENGE_PREFIX: "Challenge",
  },
} as const;