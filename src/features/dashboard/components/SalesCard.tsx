"use client"

import StatCard from "@/components/shared/StatCard"
import { TrendingUp } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { formatCurrency } from "@/lib/utils"

interface SalesCardProps {
  value: number
  growth: number
}

export default function SalesCard({ value, growth }: SalesCardProps) {
  const t = useTranslations("dashboard")
  const locale = useLocale()

  return (
    <StatCard
      title={t("totalSales")}
      value={formatCurrency(value, locale)}
      icon={TrendingUp}
      trend={{ value: growth }}
      description={t("vsLastMonth")}
      color="purple"
    />
  )
}
