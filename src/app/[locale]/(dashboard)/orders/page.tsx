"use client"

import PageHeader from "@/components/shared/PageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useTranslations, useLocale } from "next-intl"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Plus, RefreshCw, ShoppingBag } from "lucide-react"
import { toast } from "sonner"

const mockOrders = [
  { id: "ORD-9201", customer: "Ahmed Hassan", date: "2024-12-15", amount: 1250.00, status: "delivered", paymentMethod: "Credit Card", items: 4 },
  { id: "ORD-9202", customer: "Sarah Johnson", date: "2024-12-14", amount: 890.50, status: "shipped", paymentMethod: "Bank Transfer", items: 2 },
  { id: "ORD-9203", customer: "Mohammed Ali", date: "2024-12-14", amount: 2340.00, status: "processing", paymentMethod: "Cash on Delivery", items: 7 },
  { id: "ORD-9204", customer: "Emily Chen", date: "2024-12-13", amount: 567.25, status: "delivered", paymentMethod: "Credit Card", items: 3 },
  { id: "ORD-9205", customer: "Omar Khalil", date: "2024-12-12", amount: 1890.00, status: "refunded", paymentMethod: "Credit Card", items: 5 },
]

export default function OrdersPage() {
  const t = useTranslations("orders")
  const commonT = useTranslations("common")
  const locale = useLocale()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "processing":
        return <Badge variant="default">{commonT("pending")}</Badge>
      case "shipped":
        return <Badge variant="secondary">{t("shipped")}</Badge>
      case "delivered":
        return <Badge variant="success">{commonT("completed")}</Badge>
      case "refunded":
        return <Badge variant="destructive">{t("refunded")}</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("customer")}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("Orders updated...")}
              className="h-9 gap-1.5 text-xs font-semibold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{commonT("update")}</span>
            </Button>
            <Button size="sm" className="h-9 gap-1.5 text-xs font-semibold cursor-pointer">
              <Plus className="h-3.5 w-3.5" />
              <span>{t("addOrder")}</span>
            </Button>
          </div>
        }
      />

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-xs text-slate-700 dark:text-slate-350">
          <thead className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-semibold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4 text-left">{t("orderNumber")}</th>
              <th className="py-3 px-4 text-left">{t("customer")}</th>
              <th className="py-3 px-4 text-left">{t("date")}</th>
              <th className="py-3 px-4 text-left">{t("paymentMethod")}</th>
              <th className="py-3 px-4 text-center">{t("items")}</th>
              <th className="py-3 px-4 text-left">{commonT("status")}</th>
              <th className="py-3 px-4 text-right">{t("amount")}</th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => (
              <tr key={order.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-white">
                  {order.id}
                </td>
                <td className="py-3.5 px-4">{order.customer}</td>
                <td className="py-3.5 px-4 text-slate-500">{formatDate(order.date, locale)}</td>
                <td className="py-3.5 px-4 text-slate-500">{order.paymentMethod}</td>
                <td className="py-3.5 px-4 text-center">{order.items}</td>
                <td className="py-3.5 px-4">{getStatusBadge(order.status)}</td>
                <td className="py-3.5 px-4 text-right font-bold text-slate-800 dark:text-white">
                  {formatCurrency(order.amount, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
