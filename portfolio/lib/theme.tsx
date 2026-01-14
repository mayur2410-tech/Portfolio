// lib/theme.ts
"use client";
import { createContext, useContext, useState, useEffect } from "react";

type Theme = "light" | "dark";
type ThemeColor = "blue" | "red" | "purple" | "green";

interface ThemeContextType {
  theme: Theme;
  themeColor: ThemeColor;
  toggleTheme: () => void;
  setThemeColor: (color: ThemeColor) => void;
  themeColors: Record<ThemeColor, any>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [themeColor, setThemeColor] = useState<ThemeColor>("purple");
  const [mounted, setMounted] = useState(false);

  const themeColors = {
    blue: {
      primary: "from-blue-500 to-cyan-400",
      secondary: "bg-blue-500/20 text-blue-400 border-blue-500/20",
      accent: "text-blue-400",
      button: "from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600",
      hover: "hover:bg-blue-500/10",
      border: "border-blue-500/50",
      progress: "from-blue-500 to-cyan-400",
      badge: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    },
    red: {
      primary: "from-red-500 to-orange-400",
      secondary: "bg-red-500/20 text-red-400 border-red-500/20",
      accent: "text-red-400",
      button: "from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600",
      hover: "hover:bg-red-500/10",
      border: "border-red-500/50",
      progress: "from-red-500 to-orange-400",
      badge: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
    },
    purple: {
      primary: "from-purple-500 to-pink-400",
      secondary: "bg-purple-500/20 text-purple-400 border-purple-500/20",
      accent: "text-purple-400",
      button: "from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600",
      hover: "hover:bg-purple-500/10",
      border: "border-purple-500/50",
      progress: "from-purple-500 to-pink-400",
      badge: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
    },
    green: {
      primary: "from-emerald-500 to-green-400",
      secondary: "bg-emerald-500/20 text-emerald-400 border-emerald-500/20",
      accent: "text-emerald-400",
      button: "from-emerald-600 to-green-500 hover:from-emerald-700 hover:to-green-600",
      hover: "hover:bg-emerald-500/10",
      border: "border-emerald-500/50",
      progress: "from-emerald-500 to-green-400",
      badge: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
    },
  };

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    setMounted(true);
    const storedTheme = localStorage.getItem("theme") as Theme | null;
    const storedColor = localStorage.getItem("themeColor") as ThemeColor | null;
    
    if (storedTheme) {
      setTheme(storedTheme);
    } else {
      // Use system preference if no stored theme
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "dark" : "light");
    }
    
    if (storedColor) {
      setThemeColor(storedColor);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const newTheme = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme;
    });
  };

  const handleSetThemeColor = (color: ThemeColor) => {
    setThemeColor(color);
    localStorage.setItem("themeColor", color);
  };

  // Apply theme to document
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Prevent flash of unstyled content
  if (!mounted) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ theme, themeColor, toggleTheme, setThemeColor: handleSetThemeColor, themeColors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}