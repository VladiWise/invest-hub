"use client"; // This must be a client component

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function ThemeSwitch() {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  // Prevent hydration mismatch by ensuring component runs only after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-6 h-6 bg-gray-300 rounded-full animate-pulse" />;
  }

  return resolvedTheme === "dark" ? (
    <Sun
      onClick={() => setTheme("light")}
      className="cursor-pointer text-yellow-400"
      size={24}
    />
  ) : (
    <Moon
      onClick={() => setTheme("dark")}
      className="cursor-pointer text-yellow-400"
      size={24}
    />
  );
}
