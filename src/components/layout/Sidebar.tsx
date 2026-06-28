"use client"

import { useState } from "react"
import { usePathname, Link, useRouter } from "@/i18n/navigation"
import { useTranslations, useLocale } from "next-intl"
import { useSidebarStore } from "@/store/useSidebarStore"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { navigationConfig, NavItem } from "@/constants/navigation"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Settings as SettingsIcon,
  Shield,
  Menu,
} from "lucide-react"
import { useAuthStore } from "@/store/useAuthStore"

export default function Sidebar() {
  const { isCollapsed, toggleCollapse, isMobileOpen, setMobileOpen } =
    useSidebarStore()
  const pathname = usePathname()
  const locale = useLocale()
  const t = useTranslations()
  const { user, logout } = useAuthStore()
  const router = useRouter()
  const [openSubMenus, setOpenSubMenus] = useState<Record<string, boolean>>({})

  const isRtl = locale === "ar"

  const toggleSubMenu = (title: string) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const renderNavItem = (item: NavItem, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isOpen = openSubMenus[item.title] || false
    const isActive =
      item.href === ""
        ? pathname === "/" || pathname === ""
        : pathname.startsWith(item.href)

    const Icon = item.icon

    return (
      <div key={item.title} className="w-full">
        {hasChildren ? (
          <div>
            <button
              onClick={() => toggleSubMenu(item.title)}
              className={cn(
                "flex w-full items-center justify-between py-2.5 px-4 rounded-lg text-sm transition-all duration-200 cursor-pointer",
                isActive
                  ? "bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              )}
            >
              <div className="flex items-center gap-3">
                {Icon && <Icon className="h-4 w-4 shrink-0" />}
                {!isCollapsed && <span>{t(item.title)}</span>}
              </div>
              {!isCollapsed && (
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    isOpen ? "rotate-180" : ""
                  )}
                />
              )}
            </button>

            {/* Expandable sub-items */}
            <AnimatePresence initial={false}>
              {isOpen && !isCollapsed && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "overflow-hidden mt-1 flex flex-col gap-1 border-slate-800",
                    isRtl ? "mr-4 border-r pr-2" : "ml-4 border-l pl-2"
                  )}
                >
                  {item.children?.map((child) => {
                    const childActive = pathname === child.href
                    return (
                      <Link
                        key={child.title}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "py-2 px-3 rounded-md text-xs transition-colors",
                          childActive
                            ? "bg-indigo-600/10 text-indigo-400 font-semibold"
                            : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                        )}
                      >
                        {t(child.title)}
                      </Link>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <Link
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center justify-between py-2.5 px-4 rounded-lg text-sm transition-all duration-200",
              isActive
                ? "bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            )}
          >
            <div className="flex items-center gap-3">
              {Icon && <Icon className="h-4 w-4 shrink-0" />}
              {!isCollapsed && <span>{t(item.title)}</span>}
            </div>
            {item.badge && !isCollapsed && (
              <span className="flex h-5 items-center justify-center rounded-full bg-indigo-500/20 px-2 text-[10px] font-semibold text-indigo-400">
                {item.badge}
              </span>
            )}
          </Link>
        )}
      </div>
    )
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-slate-900 text-slate-100 shadow-2xl border-slate-800 border-r">
      {/* Header / Logo */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800/60">
        <Link href="" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
            <Shield className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-lg bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              AldarERP
            </span>
          )}
        </Link>

        {/* Collapsible toggle buttons (hidden on mobile) */}
        <button
          onClick={toggleCollapse}
          className="hidden lg:flex h-6 w-6 items-center justify-center rounded-md border border-slate-800 bg-slate-950 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          {isCollapsed ? (
            isRtl ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )
          ) : isRtl ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Main navigation list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {navigationConfig.map((group) => (
          <div key={group.label} className="space-y-1">
            {!isCollapsed && (
              <span className="block px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                {t(group.label)}
              </span>
            )}
            <div className="space-y-1 pt-2">
              {group.items.map((item) => renderNavItem(item))}
            </div>
          </div>
        ))}
      </div>

      {/* User profile footer section */}
      <div className="p-4 border-t border-slate-800/60 bg-slate-950/20 flex flex-col gap-2">
        {user && !isCollapsed && (
          <div className="flex items-center gap-3 px-2 py-1">
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold shadow-inner">
              {user.name.split(" ").map((n) => n[0]).join("").toUpperCase()}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-semibold text-slate-200">
                {user.name}
              </span>
              <span className="text-[10px] text-slate-500 truncate max-w-[120px]">
                {user.email}
              </span>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={cn(
            "flex items-center gap-3 py-2.5 px-4 rounded-lg text-sm text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-all cursor-pointer",
            isCollapsed ? "justify-center px-0" : ""
          )}
          title={t("auth.logout")}
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!isCollapsed && <span>{t("auth.logout")}</span>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:block h-screen fixed top-0 bottom-0 z-30 transition-all duration-300",
          isCollapsed ? "w-16" : "w-64",
          isRtl ? "right-0" : "left-0"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar overlay sheet */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Dark backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black lg:hidden"
            />
            {/* Sliding navigation pane */}
            <motion.aside
              initial={{ x: isRtl ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? "100%" : "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className={cn(
                "fixed top-0 bottom-0 z-50 w-72 h-full lg:hidden",
                isRtl ? "right-0" : "left-0"
              )}
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
