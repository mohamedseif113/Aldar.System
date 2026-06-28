"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuthStore } from "@/store/useAuthStore"
import { getInitials } from "@/lib/utils"
import { useTranslations, useLocale } from "next-intl"
import { Link, useRouter } from "@/i18n/navigation"
import { LogOut, User, Settings as SettingsIcon } from "lucide-react"

export default function UserMenu() {
  const { user, logout } = useAuthStore()
  const t = useTranslations("auth")
  const navT = useTranslations("nav")
  const locale = useLocale()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  if (!user) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 outline-none cursor-pointer">
        <Avatar className="h-9 w-9 ring-2 ring-indigo-500/20 hover:ring-indigo-500 transition-all duration-200">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-blue-500 text-white font-semibold text-xs">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>
        <div className="hidden md:flex flex-col items-start text-xs text-left">
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {user.name}
          </span>
          <span className="text-[10px] text-slate-400 capitalize">
            {user.role}
          </span>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={locale === "ar" ? "start" : "end"}
        className="w-56 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-xl"
      >
        <DropdownMenuLabel className="flex flex-col px-3 py-2 text-xs">
          <span className="font-semibold text-slate-800 dark:text-slate-200">
            {user.name}
          </span>
          <span className="text-slate-400 mt-0.5 truncate">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-slate-100 dark:bg-slate-800" />
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href="/profile" className="flex items-center gap-2 w-full">
            <User className="h-4 w-4" />
            <span>{navT("profile")}</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href="/settings" className="flex items-center gap-2 w-full">
            <SettingsIcon className="h-4 w-4" />
            <span>{navT("settings")}</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-slate-100 dark:bg-slate-800" />
        <DropdownMenuItem
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-950/20 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          <span>{t("logout")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
