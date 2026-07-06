"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, LoginFormData } from "../schemas/login.schema"
import { useAuthStore } from "@/store/useAuthStore"
import { authService } from "@/services/auth.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { useRouter, Link } from "@/i18n/navigation"
import { toast } from "sonner"

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuthStore()
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations("auth")
  const valT = useTranslations("validation")

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
    },
  })

  const rememberMeValue = watch("rememberMe")

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await authService.login({
        username: data.username,
        password: data.password,
      })

      login(response.user, response.token, response.refreshToken)
      toast.success(t("loginSuccess"))
      router.push("/")
    } catch {
      toast.error(t("loginError"))
    }
  }

  const getErrorMessage = (errorKey: string | undefined) => {
    if (!errorKey) return null
    const key = (errorKey.split(".").pop() || "") as Parameters<typeof valT>[0]
    return valT(key)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Username Field */}
      <div className="space-y-1.5">
        <Label
          htmlFor="username"
          className="text-xs font-semibold text-slate-600 dark:text-slate-300"
        >
          {t("username")}
        </Label>
        <Input
          id="username"
          type="text"
          placeholder={t("usernamePlaceholder")}
          {...register("username")}
          className={`h-11 px-4 text-sm ${
            errors.username ? "border-red-500 focus-visible:ring-red-500" : ""
          }`}
        />
        {errors.username && (
          <p className="text-[10px] text-red-500 font-medium">
            {getErrorMessage(errors.username.message)}
          </p>
        )}
      </div>

      {/* Password Field */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label
            htmlFor="password"
            className="text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            {t("password")}
          </Label>
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            {t("forgotPassword")}
          </Link>
        </div>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder={t("passwordPlaceholder")}
            {...register("password")}
            className={`h-11 px-4 text-sm ${
              locale === "ar" ? "pl-11 pr-4" : "pr-11 pl-4"
            } ${errors.password ? "border-red-500 focus-visible:ring-red-500" : ""}`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`absolute top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer ${
              locale === "ar" ? "left-3" : "right-3"
            }`}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
            <span className="sr-only">Toggle Password</span>
          </button>
        </div>
        {errors.password && (
          <p className="text-[10px] text-red-500 font-medium">
            {getErrorMessage(errors.password.message)}
          </p>
        )}
      </div>

      {/* Remember Me Checkbox */}
      <div className="flex items-center gap-2">
        <Checkbox
          id="rememberMe"
          checked={rememberMeValue}
          onCheckedChange={(checked) => setValue("rememberMe", !!checked)}
        />
        <Label
          htmlFor="rememberMe"
          className="text-xs text-slate-500 dark:text-slate-400 cursor-pointer select-none"
        >
          {t("rememberMe")}
        </Label>
      </div>

      {/* Login Button with gradient matching reference */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-11 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:shadow-indigo-600/30"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            <span>{t("login")}...</span>
          </>
        ) : (
          <span>{t("login")}</span>
        )}
      </Button>
    </form>
  )
}
