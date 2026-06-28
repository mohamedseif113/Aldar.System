"use client"

import { useLocale, useTranslations } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"

export default function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations("common")

  const toggleLanguage = () => {
    const nextLocale = locale === "en" ? "ar" : "en"
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLanguage}
      className="relative hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200"
      title={locale === "en" ? "العربية" : "English"}
    >
      <Languages className="h-5 w-5 text-slate-600 dark:text-slate-300" />
      <span className="sr-only">{t("language")}</span>
    </Button>
  )
}
