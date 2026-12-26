"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

const darkQuery = "(prefers-color-scheme: dark)";

// Run in the document head before the browser paints the exported page.
const initialTheme = `(() => {
  let t;
  try { t = localStorage.getItem("theme"); } catch {}
  document.documentElement.classList.toggle("dark",
    t === "dark" || (t !== "light" && matchMedia("${darkQuery}").matches));
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: initialTheme }} />;
}

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({ theme: "light", toggleTheme: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const followsSystem = useRef(true);

  function applyTheme(next: Theme) {
    document.documentElement.classList.toggle("dark", next === "dark");
    setTheme(next);
  }

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      // Storage can be disabled by the browser.
    }
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
      return;
    }

    const media = window.matchMedia(darkQuery);
    const sync = () => {
      if (followsSystem.current) applyTheme(media.matches ? "dark" : "light");
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    followsSystem.current = false;
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Keep the user's choice in this tab when it cannot be saved.
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
