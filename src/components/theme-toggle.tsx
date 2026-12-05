"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "serbatech-admin-theme";

function applyTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  };

  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Ganti tema"
      className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-muted transition hover:bg-background"
    >
      <Sun
        className={`absolute h-5 w-5 transition-all duration-200 ${isDark ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"}`}
      />
      <Moon
        className={`absolute h-5 w-5 transition-all duration-200 ${isDark ? "translate-y-5 opacity-0" : "translate-y-0 opacity-100"}`}
      />
    </button>
  );
}
