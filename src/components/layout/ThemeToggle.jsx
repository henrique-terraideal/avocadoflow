import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const escuro = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={escuro ? "Ativar modo claro" : "Ativar modo escuro"}
      title={escuro ? "Modo claro" : "Modo escuro"}
      className={`inline-flex items-center justify-center w-10 h-10 min-h-[44px] min-w-[44px] rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors ${className}`}
    >
      {escuro ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}