"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { userSchema, UserFormData } from "../schemas/user.schema"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader2 } from "lucide-react"
import { useTranslations } from "next-intl"
import { useRouter } from "@/i18n/navigation"
import { toast } from "sonner"

interface UserFormProps {
  initialData?: UserFormData
  onSubmit: (data: UserFormData) => Promise<void>
}

export default function UserForm({ initialData, onSubmit }: UserFormProps) {
  const t = useTranslations("users")
  const commonT = useTranslations("common")
  const valT = useTranslations("validation")
  const router = useRouter()

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: initialData || {
      name: "",
      email: "",
      phone: "",
      role: "viewer",
      department: "",
      status: "active",
    },
  })

  const roleValue = watch("role")
  const statusValue = watch("status")

  const handleFormSubmit = async (data: UserFormData) => {
    try {
      await onSubmit(data)
      toast.success(initialData ? t("userUpdated") : t("userCreated"))
      router.push("/users")
    } catch {
      toast.error(commonT("serverErrorMessage"))
    }
  }

  const getErrorMessage = (errorKey: string | undefined) => {
    if (!errorKey) return null
    const key = (errorKey.split(".").pop() || "") as Parameters<typeof valT>[0]
    return valT(key)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6 max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("fullName")}
          </Label>
          <Input
            id="name"
            placeholder={t("fullName")}
            {...register("name")}
            className="h-10 text-sm"
          />
          {errors.name && (
            <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.name.message)}</p>
          )}
        </div>

        {/* Email Address */}
        <div className="space-y-1.5">
          <Label htmlFor="email" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("email")}
          </Label>
          <Input
            id="email"
            type="email"
            placeholder={t("email")}
            {...register("email")}
            className="h-10 text-sm"
          />
          {errors.email && (
            <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.email.message)}</p>
          )}
        </div>

        {/* Phone Number */}
        <div className="space-y-1.5">
          <Label htmlFor="phone" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("phone")}
          </Label>
          <Input
            id="phone"
            placeholder={t("phone")}
            {...register("phone")}
            className="h-10 text-sm"
          />
          {errors.phone && (
            <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.phone.message)}</p>
          )}
        </div>

        {/* Department */}
        <div className="space-y-1.5">
          <Label htmlFor="department" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("department")}
          </Label>
          <Input
            id="department"
            placeholder={t("department")}
            {...register("department")}
            className="h-10 text-sm"
          />
          {errors.department && (
            <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.department.message)}</p>
          )}
        </div>

        {/* Role Select */}
        <div className="space-y-1.5">
          <Label htmlFor="role" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("role")}
          </Label>
          <Select
            value={roleValue}
            onValueChange={(val) => setValue("role", val as "admin" | "manager" | "editor" | "viewer")}
          >
            <SelectTrigger className="h-10">
               <SelectValue placeholder={t("role")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">{t("admin")}</SelectItem>
              <SelectItem value="manager">{t("manager")}</SelectItem>
              <SelectItem value="editor">{t("editor")}</SelectItem>
              <SelectItem value="viewer">{t("viewer")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Status Select */}
        <div className="space-y-1.5">
          <Label htmlFor="status" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("status")}
          </Label>
          <Select
            value={statusValue}
            onValueChange={(val) => setValue("status", val as "active" | "inactive")}
          >
            <SelectTrigger className="h-10">
              <SelectValue placeholder={t("status")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">{commonT("active")}</SelectItem>
              <SelectItem value="inactive">{commonT("inactive")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 justify-end border-t border-slate-100 dark:border-slate-800 pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/users")}
          disabled={isSubmitting}
          className="h-10 text-xs font-medium cursor-pointer"
        >
          {commonT("cancel")}
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-10 text-xs font-semibold cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin mr-2" />
              <span>{commonT("loading")}</span>
            </>
          ) : (
            <span>{initialData ? commonT("update") : commonT("create")}</span>
          )}
        </Button>
      </div>
    </form>
  )
}
