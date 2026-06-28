"use client"

import StatCard from "@/components/shared/StatCard"
import { ShoppingCart } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { formatNumber } from "@/lib/utils"

interface OrdersCardProps {
  value: number
  growth: number
}

export default function OrdersCard({ value, growth }: OrdersCardProps) {
  const t = useTranslations("dashboard")
  const locale = useLocale()

  return (
    <StatCard
      title={t("totalOrders")}
      value={formatNumber(value, locale)}
      icon={ShoppingCart}
      trend={{ value: growth }}
      description={t("vsLastMonth")}
      color="emerald"
    />
  )
}
