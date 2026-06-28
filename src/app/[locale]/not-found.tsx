"use client"

import { Button } from "@/components/ui/button"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { AlertCircle } from "lucide-react"

export default function NotFoundPage() {
  const t = useTranslations("errors")

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 text-center">
      <div className="p-4 rounded-full bg-red-100 dark:bg-red-950/20 text-red-500 mb-6 animate-bounce">
        <AlertCircle className="h-10 w-10" />
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
        404
      </h1>
      <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">
        {t("notFound")}
      </h2>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-6">
        {t("notFoundMessage")}
      </p>
      <Button asChild size="sm" className="h-10 text-xs font-semibold cursor-pointer">
        <Link href="/">
          {t("goHome")}
        </Link>
      </Button>
    </main>
  )
}
