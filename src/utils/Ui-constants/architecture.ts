export const ARCHITECTURE_CONSTANTS = {
  SECTION_ID: "architecture",
  DEFAULT_ARCH_ID: "pms-architecture",
  HEADER: {
    TAG: "System Architecture & Engineering Depth",
    TITLE: "End-to-End System Pipelines",
    SUBTITLE:
      "A deeper look into how state machine constraints, in-memory caching, and offline-first mobile sync mechanisms are implemented in production.",
  },
  PIPELINE_LABELS: {
    PMS: "Pipeline 01 • Governance",
    GOODAIR: "Pipeline 02 • IoT Telemetry",
    MOBILE: "Pipeline 03 • Mobile Sync",
  },
  CARD: {
    EYEBROW: "Architecture Deep Dive",
    DATA_GUARANTEE_PREFIX: "Data Guarantee:",
  },
} as const;

export const getPipelineLabel = (archId: string): string => {
  if (archId.includes("pms")) return ARCHITECTURE_CONSTANTS.PIPELINE_LABELS.PMS;
  if (archId.includes("goodair")) {
    return ARCHITECTURE_CONSTANTS.PIPELINE_LABELS.GOODAIR;
  }
  return ARCHITECTURE_CONSTANTS.PIPELINE_LABELS.MOBILE;
};