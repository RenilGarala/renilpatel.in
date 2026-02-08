"use client";


import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <button
      className="z-40 rounded-md p-2 transition-colors hover:bg-gray-200 dark:hover:bg-gray-800"
      onClick={() => setTheme((theme) => (theme === "dark" ? "light" : "dark"))}
    >
      <Sun className="hidden h-4 w-4 text-gray-100 dark:block" />
      <Moon className="block h-4 w-4 text-gray-800 dark:hidden" />
    </button>
  );
}
