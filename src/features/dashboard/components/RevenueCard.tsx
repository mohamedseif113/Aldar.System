"use client"

import StatCard from "@/components/shared/StatCard"
import { DollarSign } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { formatCurrency } from "@/lib/utils"

interface RevenueCardProps {
  value: number
  growth: number
}

export default function RevenueCard({ value, growth }: RevenueCardProps) {
  const t = useTranslations("dashboard")
  const locale = useLocale()

  return (
    <StatCard
      title={t("totalRevenue")}
      value={formatCurrency(value, locale)}
      icon={DollarSign}
      trend={{ value: growth }}
      description={t("vsLastMonth")}
      color="indigo"
    />
  )
}
