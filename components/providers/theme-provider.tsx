"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  const applyTheme = (isLight: boolean) => {
    const root = document.documentElement;
    if (isLight) {
      root.classList.remove("dark");
      root.classList.add("light-mode");
      document.body.classList.add("light-mode");
    } else {
      root.classList.add("dark");
      root.classList.remove("light-mode");
      document.body.classList.remove("light-mode");
    }
  };

  useEffect(() => {
    const stored = localStorage.getItem("luckey-theme") as Theme | null;
    if (stored) {
      setTheme(stored);
      applyTheme(stored === "light");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next === "light");
    localStorage.setItem("luckey-theme", next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      theme: "dark" as Theme,
      toggleTheme: () => {},
    };
  }
  return ctx;
}
