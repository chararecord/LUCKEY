"use client";

import Link from "next/link";
import { useTheme } from "@/components/providers/theme-provider";
import { Sparkles } from "lucide-react";

export function LuckeyHeader() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center pointer-events-auto">
      <Link href="/" className="hover:opacity-90 transition-opacity">
        <h1 className="text-3xl logo-font text-metal">Luckey</h1>
        <p className="label-glow mt-1 text-metal">THE FLOW OF DESTINY</p>
      </Link>
      <button
        type="button"
        onClick={toggleTheme}
        className="w-12 h-12 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        aria-label="테마 전환"
      >
        <Sparkles className="h-5 w-5 text-metal opacity-60" />
      </button>
    </header>
  );
}
