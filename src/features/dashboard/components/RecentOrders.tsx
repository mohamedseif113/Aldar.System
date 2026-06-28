"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { useTranslations, useLocale } from "next-intl"
import { formatCurrency } from "@/lib/utils"

interface RecentOrder {
  id: string
  customer: string
  amount: number
  status: "processing" | "shipped" | "delivered" | "refunded"
  date: string
}

interface RecentOrdersProps {
  orders: RecentOrder[]
}

export default function RecentOrders({ orders }: RecentOrdersProps) {
  const t = useTranslations("dashboard")
  const commonT = useTranslations("common")
  const ordersT = useTranslations("orders")
  const locale = useLocale()

  const getStatusBadge = (status: RecentOrder["status"]) => {
    switch (status) {
      case "processing":
        return <Badge variant="default">{ordersT("processing")}</Badge>
      case "shipped":
        return <Badge variant="secondary">{ordersT("shipped")}</Badge>
      case "delivered":
        return <Badge variant="success">{ordersT("delivered")}</Badge>
      case "refunded":
        return <Badge variant="destructive">{ordersT("refunded")}</Badge>
    }
  }

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="pb-4">
        <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-200">
          {t("recentOrders")}
        </CardTitle>
      </CardHeader>
      <CardContent className="h-80 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs font-semibold">{ordersT("orderNumber")}</TableHead>
              <TableHead className="text-xs font-semibold">{ordersT("customer")}</TableHead>
              <TableHead className="text-xs font-semibold">{commonT("status")}</TableHead>
              <TableHead className="text-xs font-semibold text-right">{ordersT("amount")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                <TableCell className="text-xs font-bold text-slate-800 dark:text-slate-100">
                  {order.id}
                </TableCell>
                <TableCell className="text-xs text-slate-600 dark:text-slate-350">
                  {order.customer}
                </TableCell>
                <TableCell className="text-xs">
                  {getStatusBadge(order.status)}
                </TableCell>
                <TableCell className="text-xs text-right font-semibold text-slate-700 dark:text-slate-300">
                  {formatCurrency(order.amount, locale)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
