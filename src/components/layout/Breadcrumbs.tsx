"use client"

import { usePathname, Link } from "@/i18n/navigation"
import { useTranslations, useLocale } from "next-intl"
import { ChevronRight, Home } from "lucide-react"

export default function Breadcrumbs() {
  const pathname = usePathname()
  const t = useTranslations("nav")
  const locale = useLocale()

  const segments = pathname.split("/").filter(Boolean)

  if (segments.length === 0) return null

  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 py-1">
      <Link
        href=""
        className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span className="sr-only">{t("dashboard")}</span>
      </Link>
      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join("/")}`
        const isLast = index === segments.length - 1
        const translationKey = segment.toLowerCase()

        // Translate the path segment if we have a key in nav.json, otherwise fallback to capitalised segment
        let label = segment
        try {
          label = t(translationKey)
        } catch {
          label = segment.charAt(0).toUpperCase() + segment.slice(1)
        }

        return (
          <div key={href} className="flex items-center gap-1.5">
            <ChevronRight className={`h-3 w-3 opacity-60 ${locale === "ar" ? "rotate-180" : ""}`} />
            {isLast ? (
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {label}
              </span>
            ) : (
              <Link
                href={href}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {label}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}
