"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Theme = "ocean" | "cherry" | "forest" | "sunset" | "midnight";

export const themes: Record<Theme, { name: string; from: string; via: string; to: string; primary: string; accent: string; emoji: string }> = {
  ocean: {
    name: "海洋蓝",
    from: "from-slate-950",
    via: "via-indigo-950",
    to: "to-slate-900",
    primary: "indigo",
    accent: "purple",
    emoji: "🌊",
  },
  cherry: {
    name: "樱花粉",
    from: "from-rose-950",
    via: "via-pink-950",
    to: "to-slate-900",
    primary: "pink",
    accent: "rose",
    emoji: "🌸",
  },
  forest: {
    name: "森林绿",
    from: "from-slate-950",
    via: "via-emerald-950",
    to: "to-slate-900",
    primary: "emerald",
    accent: "teal",
    emoji: "🌿",
  },
  sunset: {
    name: "日落橙",
    from: "from-slate-950",
    via: "via-orange-950",
    to: "to-red-950",
    primary: "orange",
    accent: "red",
    emoji: "🔥",
  },
  midnight: {
    name: "午夜黑",
    from: "from-black",
    via: "via-slate-950",
    to: "to-zinc-900",
    primary: "zinc",
    accent: "slate",
    emoji: "🌙",
  },
};

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("ocean");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as Theme | null;
    if (saved && themes[saved]) {
      setThemeState(saved);
    }
  }, []);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export function useThemeGradient() {
  const { theme } = useTheme();
  const t = themes[theme];
  return `bg-gradient-to-br ${t.from} ${t.via} ${t.to}`;
}
