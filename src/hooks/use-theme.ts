"use client";

import { useCallback, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const THEME_EVENT = "themechange";

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

const getTheme = (): Theme =>
  document.documentElement.classList.contains("light") ? "light" : "dark";

/** The class on <html> is the single source of truth for the theme. */
function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => "dark");

  const toggleTheme = useCallback(() => {
    const current = getTheme();
    const next = current === "light" ? "dark" : "light";
    document.documentElement.classList.replace(current, next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return { theme, toggleTheme };
}

export { useTheme };
