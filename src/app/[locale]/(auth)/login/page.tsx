import LoginForm from "@/features/auth/components/LoginForm"
import LanguageSwitcher from "@/components/layout/LanguageSwitcher"
import { Shield } from "lucide-react"
import { getTranslations } from "next-intl/server"

export default async function LoginPage() {
  const t = await getTranslations("auth")

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-tr from-indigo-900 via-indigo-800 to-blue-700 p-4">
      {/* Top right language switcher */}
      <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-lg overflow-hidden border border-white/10">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-md scale-95 md:scale-100 transition-all duration-300">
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
              {t("loginTitle")}
            </h2>
            <p className="text-xs text-slate-400 mt-1">{t("loginSubtitle")}</p>
          </div>

          <LoginForm />
        </div>
      </div>
    </main>
  )
}
