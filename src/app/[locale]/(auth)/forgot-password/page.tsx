import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Shield, ArrowLeft } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default async function ForgotPasswordPage() {
  const t = await getTranslations("auth")

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-tr from-indigo-900 via-indigo-800 to-blue-700 p-4">
      <div className="w-full max-w-md">
        {/* Logo Container */}
        <div className="flex flex-col items-center mb-6 text-white text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-xl mb-3">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">AldarERP</h1>
        </div>

        {/* Card Form */}
        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/20 dark:border-slate-800/40 p-8 rounded-2xl shadow-2xl">
          <div className="text-center mb-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              {t("forgotPasswordTitle")}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {t("forgotPasswordSubtitle")}
            </p>
          </div>

          <form className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {t("email")}
              </Label>
              <Input
                id="email"
                type="email"
                placeholder={t("emailPlaceholder")}
                className="h-11 px-4 text-sm"
                required
              />
            </div>

            <Button className="w-full h-11 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg">
              {t("sendResetLink")}
            </Button>

            <div className="text-center pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{t("backToLogin")}</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
