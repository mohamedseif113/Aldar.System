"use client"

import PageHeader from "@/components/shared/PageHeader"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useTranslations, useLocale } from "next-intl"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Plus, RefreshCw } from "lucide-react"
import { toast } from "sonner"

const mockInvoices = [
  { id: "INV-201", client: "Central Mall Inc.", issueDate: "2024-12-01", dueDate: "2024-12-30", amount: 45000.00, status: "paid" },
  { id: "INV-202", client: "Al-Hamra Residency", issueDate: "2024-12-10", dueDate: "2025-01-10", amount: 18500.00, status: "unpaid" },
  { id: "INV-203", client: "General Hospital", issueDate: "2024-11-15", dueDate: "2024-12-15", amount: 7200.00, status: "overdue" },
  { id: "INV-204", client: "HQ Design Offices", issueDate: "2024-12-14", dueDate: "2025-01-14", amount: 12400.00, status: "draft" },
]

export default function InvoicesPage() {
  const t = useTranslations("invoices")
  const commonT = useTranslations("common")
  const locale = useLocale()

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge variant="success">{t("paid")}</Badge>
      case "unpaid":
        return <Badge variant="warning">{t("unpaid")}</Badge>
      case "overdue":
        return <Badge variant="destructive">{t("overdue")}</Badge>
      case "draft":
        return <Badge variant="outline">{t("draft")}</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("client")}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("Invoices updated...")}
              className="h-9 gap-1.5 text-xs font-semibold"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{commonT("update")}</span>
            </Button>
            <Button size="sm" className="h-9 gap-1.5 text-xs font-semibold cursor-pointer">
              <Plus className="h-3.5 w-3.5" />
              <span>{t("addInvoice")}</span>
            </Button>
          </div>
        }
      />

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-xs text-slate-700 dark:text-slate-350">
          <thead className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-semibold border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="py-3 px-4 text-left">{t("invoiceNumber")}</th>
              <th className="py-3 px-4 text-left">{t("client")}</th>
              <th className="py-3 px-4 text-left">{t("issueDate")}</th>
              <th className="py-3 px-4 text-left">{t("dueDate")}</th>
              <th className="py-3 px-4 text-left">{commonT("status")}</th>
              <th className="py-3 px-4 text-right">{t("amount")}</th>
            </tr>
          </thead>
          <tbody>
            {mockInvoices.map((invoice) => (
              <tr key={invoice.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-white">
                  {invoice.id}
                </td>
                <td className="py-3.5 px-4">{invoice.client}</td>
                <td className="py-3.5 px-4 text-slate-500">{formatDate(invoice.issueDate, locale)}</td>
                <td className="py-3.5 px-4 text-slate-500">{formatDate(invoice.dueDate, locale)}</td>
                <td className="py-3.5 px-4">{getStatusBadge(invoice.status)}</td>
                <td className="py-3.5 px-4 text-right font-bold text-slate-800 dark:text-white">
                  {formatCurrency(invoice.amount, locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
