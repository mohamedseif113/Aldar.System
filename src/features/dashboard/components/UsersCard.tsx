"use client"

import StatCard from "@/components/shared/StatCard"
import { Users } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { formatNumber } from "@/lib/utils"

interface UsersCardProps {
  value: number
  growth: number
}

export default function UsersCard({ value, growth }: UsersCardProps) {
  const t = useTranslations("dashboard")
  const locale = useLocale()

  return (
    <StatCard
      title={t("totalUsers")}
      value={formatNumber(value, locale)}
      icon={Users}
      trend={{ value: growth }}
      description={t("vsLastMonth")}
      color="blue"
    />
  )
}
