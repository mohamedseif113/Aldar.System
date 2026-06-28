"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useTranslations } from "next-intl"
import { AlertTriangle } from "lucide-react"

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const t = useTranslations("errors")

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 text-center">
      <div className="p-4 rounded-full bg-amber-100 dark:bg-amber-950/20 text-amber-500 mb-6">
        <AlertTriangle className="h-10 w-10 animate-pulse" />
      </div>
      <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">
        {t("serverError")}
      </h2>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-6">
        {t("serverErrorMessage")}
      </p>
      <div className="flex gap-2">
        <Button onClick={reset} size="sm" className="h-10 text-xs font-semibold cursor-pointer">
          {t("tryAgain")}
        </Button>
      </div>
    </main>
  )
}
