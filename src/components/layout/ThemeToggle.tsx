"use client"

import { useThemeStore } from "@/store/useThemeStore"
import { Button } from "@/components/ui/button"
import { Sun, Moon } from "lucide-react"
import { useTranslations } from "next-intl"

export default function ThemeToggle() {
  const { theme, setTheme } = useThemeStore()
  const t = useTranslations("settings")

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="relative hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200"
      title={theme === "dark" ? t("lightMode") : t("darkMode")}
    >
      <Sun className="h-5 w-5 scale-100 rotate-0 transition-all dark:scale-0 dark:rotate-90 text-slate-600" />
      <Moon className="absolute h-5 w-5 scale-0 -rotate-90 transition-all dark:scale-100 dark:rotate-0 text-slate-300" />
      <span className="sr-only">{t("theme")}</span>
    </Button>
  )
}
