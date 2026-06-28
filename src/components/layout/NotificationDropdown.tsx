"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { useNotificationStore } from "@/store/useNotificationStore"
import { formatDate } from "@/lib/utils"
import { useLocale, useTranslations } from "next-intl"
import { useMemo } from "react"

export default function NotificationDropdown() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotificationStore()
  const locale = useLocale()
  const t = useTranslations("notifications")

  const sortedNotifications = useMemo(() => {
    return [...notifications].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  }, [notifications])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200"
        >
          <Bell className="h-5 w-5 text-slate-600 dark:text-slate-300" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900 animate-pulse">
              {unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={locale === "ar" ? "start" : "end"}
        className="w-80 p-0 overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-xl"
      >
        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
          <DropdownMenuLabel className="font-semibold text-sm text-slate-700 dark:text-slate-300">
            {t("title")}
          </DropdownMenuLabel>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              {t("markAllRead")}
            </button>
          )}
        </div>
        <div className="max-h-72 overflow-y-auto">
          {sortedNotifications.length === 0 ? (
            <div className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {t("noNotifications")}
            </div>
          ) : (
            sortedNotifications.map((n) => (
              <DropdownMenuItem
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={`flex flex-col items-start px-4 py-3 border-b border-slate-50 dark:border-slate-800/40 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors cursor-pointer ${
                  !n.read ? "bg-indigo-50/30 dark:bg-indigo-950/10" : ""
                }`}
              >
                <div className="flex w-full items-start justify-between">
                  <span className={`text-xs font-semibold ${!n.read ? "text-slate-900 dark:text-slate-100" : "text-slate-600 dark:text-slate-400"}`}>
                    {n.title}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {formatDate(n.createdAt, locale)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {n.message}
                </p>
              </DropdownMenuItem>
            ))
          )}
        </div>
        <div className="px-4 py-2 text-center bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800">
          <button className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline w-full cursor-pointer">
            {t("viewAll")}
          </button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
