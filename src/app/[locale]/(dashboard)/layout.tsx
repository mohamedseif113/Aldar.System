"use client"

import { useEffect, useState } from "react"
import { useAuthStore } from "@/store/useAuthStore"
import { useRouter } from "@/i18n/navigation"
import Sidebar from "@/components/layout/Sidebar"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { useSidebarStore } from "@/store/useSidebarStore"
import { useLocale } from "next-intl"
import { cn } from "@/lib/utils"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated, user } = useAuthStore()
  const { isCollapsed } = useSidebarStore()
  const router = useRouter()
  const locale = useLocale()
  const [mounted, setMounted] = useState(false)

  const isRtl = locale === "ar"

  useEffect(() => {
    setMounted(true)
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!mounted || !isAuthenticated) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main Content Wrap */}
      <div
        className={cn(
          "min-h-screen flex flex-col transition-all duration-300",
          isCollapsed ? "lg:pl-16" : "lg:pl-64",
          isRtl
            ? isCollapsed
              ? "lg:pr-16 lg:pl-0"
              : "lg:pr-64 lg:pl-0"
            : ""
        )}
      >
        <Header />

        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  )
}
