import nextVitals from "eslint-config-next/core-web-vitals";
export default [
  ...nextVitals,
  { rules: { "@next/next/no-page-custom-font": "off" } },
  {
    ignores: [".next/**", ".next-preview/**", ".next-build/**", "artifacts/**"],
  },
];
