"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Lead } from "@/services/crm.service"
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

export const leadSchema = z.object({
  name: z.string().min(2, { message: "validation.required" }),
  company: z.string().min(2, { message: "validation.required" }),
  email: z.string().email({ message: "validation.email" }),
  phone: z.string().min(5, { message: "validation.required" }),
  value: z.coerce.number().min(0, { message: "validation.required" }),
  status: z.enum(["lead", "contacted", "qualified", "proposal", "negotiation", "won", "lost"]),
  source: z.enum(["website", "referral", "linkedin", "email", "cold-call", "advertisement"]),
  owner: z.string().min(2, { message: "validation.required" }),
})

export type LeadFormData = z.infer<typeof leadSchema>

interface LeadFormProps {
  initialData?: Lead
  onSubmit: (data: LeadFormData) => Promise<void>
  onCancel: () => void
}

export default function LeadForm({ initialData, onSubmit, onCancel }: LeadFormProps) {
  const t = useTranslations("crm")
  const commonT = useTranslations("common")
  const valT = useTranslations("validation")

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          company: initialData.company,
          email: initialData.email,
          phone: initialData.phone,
          value: initialData.value,
          status: initialData.status,
          source: initialData.source,
          owner: initialData.owner,
        }
      : {
          name: "",
          company: "",
          email: "",
          phone: "",
          value: 0,
          status: "lead",
          source: "website",
          owner: "Sarah Johnson",
        },
  })

  const statusValue = watch("status")
  const sourceValue = watch("source")
  const ownerValue = watch("owner")

  const handleFormSubmit = async (data: LeadFormData) => {
    await onSubmit(data)
  }

  const getErrorMessage = (errorKey: string | undefined) => {
    if (!errorKey) return null
    // Extract the raw validation key like 'required' or 'email'
    const key = (errorKey.split(".").pop() || "") as Parameters<typeof valT>[0]
    return valT(key)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
      <div className="space-y-4">
        {/* Name */}
        <div className="space-y-1.5">
          <Label htmlFor="name" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("leadName")}
          </Label>
          <Input
            id="name"
            placeholder={t("leadName")}
            {...register("name")}
            className="h-10 text-xs md:text-sm"
          />
          {errors.name && (
            <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.name.message)}</p>
          )}
        </div>

        {/* Company */}
        <div className="space-y-1.5">
          <Label htmlFor="company" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("company")}
          </Label>
          <Input
            id="company"
            placeholder={t("company")}
            {...register("company")}
            className="h-10 text-xs md:text-sm"
          />
          {errors.company && (
            <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.company.message)}</p>
          )}
        </div>

        {/* Contact details row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t("email")}
            </Label>
            <Input
              id="email"
              type="email"
              placeholder={t("email")}
              {...register("email")}
              className="h-10 text-xs md:text-sm"
            />
            {errors.email && (
              <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.email.message)}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label htmlFor="phone" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {t("phone")}
            </Label>
            <Input
              id="phone"
              placeholder={t("phone")}
              {...register("phone")}
              className="h-10 text-xs md:text-sm"
            />
            {errors.phone && (
              <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.phone.message)}</p>
            )}
          </div>
        </div>

        {/* Deal Value */}
        <div className="space-y-1.5">
          <Label htmlFor="value" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("value")} ($)
          </Label>
          <Input
            id="value"
            type="number"
            placeholder={t("value")}
            {...register("value")}
            className="h-10 text-xs md:text-sm"
          />
          {errors.value && (
            <p className="text-[10px] text-red-500 font-medium">{getErrorMessage(errors.value.message)}</p>
          )}
        </div>

        {/* Status (Stage) */}
        <div className="space-y-1.5">
          <Label htmlFor="status" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("status")}
          </Label>
          <Select
            value={statusValue}
            onValueChange={(val) => setValue("status", val as Lead["status"])}
          >
            <SelectTrigger className="h-10 text-xs md:text-sm">
              <SelectValue placeholder={t("status")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem className="text-xs" value="lead">{t("stages.lead")}</SelectItem>
              <SelectItem className="text-xs" value="contacted">{t("stages.contacted")}</SelectItem>
              <SelectItem className="text-xs" value="qualified">{t("stages.qualified")}</SelectItem>
              <SelectItem className="text-xs" value="proposal">{t("stages.proposal")}</SelectItem>
              <SelectItem className="text-xs" value="negotiation">{t("stages.negotiation")}</SelectItem>
              <SelectItem className="text-xs" value="won">{t("stages.won")}</SelectItem>
              <SelectItem className="text-xs" value="lost">{t("stages.lost")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Source */}
        <div className="space-y-1.5">
          <Label htmlFor="source" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("source")}
          </Label>
          <Select
            value={sourceValue}
            onValueChange={(val) => setValue("source", val as Lead["source"])}
          >
            <SelectTrigger className="h-10 text-xs md:text-sm">
              <SelectValue placeholder={t("source")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem className="text-xs" value="website">{t("sources.website")}</SelectItem>
              <SelectItem className="text-xs" value="referral">{t("sources.referral")}</SelectItem>
              <SelectItem className="text-xs" value="linkedin">{t("sources.linkedin")}</SelectItem>
              <SelectItem className="text-xs" value="email">{t("sources.email")}</SelectItem>
              <SelectItem className="text-xs" value="cold-call">{t("sources.cold-call")}</SelectItem>
              <SelectItem className="text-xs" value="advertisement">{t("sources.advertisement")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Owner */}
        <div className="space-y-1.5">
          <Label htmlFor="owner" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {t("owner")}
          </Label>
          <Select
            value={ownerValue}
            onValueChange={(val) => setValue("owner", val)}
          >
            <SelectTrigger className="h-10 text-xs md:text-sm">
              <SelectValue placeholder={t("owner")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem className="text-xs" value="Sarah Johnson">Sarah Johnson</SelectItem>
              <SelectItem className="text-xs" value="Ahmed Hassan">Ahmed Hassan</SelectItem>
              <SelectItem className="text-xs" value="Mohammed Ali">Mohammed Ali</SelectItem>
              <SelectItem className="text-xs" value="Omar Khalil">Omar Khalil</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 justify-end border-t border-slate-100 dark:border-slate-800 pt-5 mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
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
