"use client";
import React, { createContext, useContext, useSyncExternalStore } from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
type ThemeMode = "dark" | "light";
interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}
const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
  setTheme: () => {},
});
export const useTheme = () => useContext(ThemeContext);
function getTheme(): ThemeMode {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
function subscribe(callback: () => void) {
  const sync = (event: StorageEvent) => {
    if (event.storageArea !== localStorage) return;
    if (event.key !== "portfolio-theme" && event.key !== null) return;
    document.documentElement.dataset.theme = event.newValue === "light" ? "light" : "dark";
    callback();
  };
  window.addEventListener("portfolio-theme-change", callback);
  window.addEventListener("storage", sync);
  return () => {
    window.removeEventListener("portfolio-theme-change", callback);
    window.removeEventListener("storage", sync);
  };
}
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    getTheme,
    () => "dark" as ThemeMode,
  );
  const setTheme = (mode: ThemeMode) => {
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem("portfolio-theme", mode);
    } catch {}
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };
  const isDark = theme === "dark";
  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme: () => setTheme(isDark ? "light" : "dark"),
      }}
    >
      <ConfigProvider
        theme={{
          algorithm: isDark
            ? antdTheme.darkAlgorithm
            : antdTheme.defaultAlgorithm,
          token: {
            colorPrimary: isDark ? "#ff795c" : "#b93b25",
            colorBgBase: isDark ? "#1c1e1b" : "#f2f1ed",
            colorTextBase: isDark ? "#efeee8" : "#20211e",
            borderRadius: 2,
            fontFamily: "Manrope, Arial, sans-serif",
          },
        }}
      >
        <div className="theme-wrapper">{children}</div>
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}

