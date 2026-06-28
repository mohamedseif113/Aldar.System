"use client"

import { useSidebarStore } from "@/store/useSidebarStore"
import { Button } from "@/components/ui/button"
import { Menu, Search, X } from "lucide-react"
import LanguageSwitcher from "./LanguageSwitcher"
import ThemeToggle from "./ThemeToggle"
import NotificationDropdown from "./NotificationDropdown"
import UserMenu from "./UserMenu"
import Breadcrumbs from "./Breadcrumbs"
import { useTranslations, useLocale } from "next-intl"
import { Input } from "@/components/ui/input"

export default function Header() {
  const { toggleMobile } = useSidebarStore()
  const t = useTranslations("common")
  const locale = useLocale()

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md px-6 shadow-sm">
      <div className="flex items-center gap-4">
        {/* Toggle mobile sidebar */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMobile}
          className="lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>

        {/* Breadcrumbs */}
        <div className="hidden sm:block">
          <Breadcrumbs />
        </div>
      </div>

      {/* Center/Right Items */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Quick Search */}
        <div className="relative hidden md:block w-64">
          <Search className={`absolute top-2.5 h-4 w-4 text-slate-400 ${locale === "ar" ? "right-3" : "left-3"}`} />
          <Input
            type="search"
            placeholder={t("search")}
            className={`w-full bg-slate-50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800/80 text-xs ${locale === "ar" ? "pr-9 pl-4" : "pl-9 pr-4"}`}
          />
        </div>

        {/* Today's Date */}
        <span className="hidden lg:inline text-xs font-semibold text-slate-500 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-100 dark:border-slate-800">
          {new Date().toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>

        <LanguageSwitcher />
        <ThemeToggle />
        <NotificationDropdown />
        <UserMenu />
      </div>
    </header>
  )
}
