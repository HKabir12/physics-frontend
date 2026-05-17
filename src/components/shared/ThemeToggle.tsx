"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`
        relative flex items-center w-14 h-7 rounded-full p-1 transition-all duration-300 focus:outline-none
        focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2
        ${isDark
          ? "bg-brand-violet/40 border border-brand-violet/50"
          : "bg-amber-100 border border-amber-300"
        }
      `}
    >
      {/* Sliding knob */}
      <span
        className={`
          absolute flex items-center justify-center w-5 h-5 rounded-full shadow-md
          transition-all duration-300 ease-in-out
          ${isDark
            ? "translate-x-7 bg-brand-violet"
            : "translate-x-0 bg-amber-400"
          }
        `}
      >
        {isDark
          ? <Moon  size={11} className="text-white" />
          : <Sun   size={11} className="text-white" />
        }
      </span>

      {/* Background icons (faded) */}
      <Sun
        size={12}
        className={`absolute left-1.5 transition-opacity duration-300 ${
          isDark ? "opacity-30 text-brand-muted" : "opacity-0"
        }`}
      />
      <Moon
        size={12}
        className={`absolute right-1.5 transition-opacity duration-300 ${
          isDark ? "opacity-0" : "opacity-30 text-brand-muted"
        }`}
      />
    </button>
  );
}
