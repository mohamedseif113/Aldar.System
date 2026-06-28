"use client"

import PageHeader from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTranslations, useLocale } from "next-intl"
import { FileText, Download, BarChart2 } from "lucide-react"
import { toast } from "sonner"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const mockReportData = [
  { month: "Jan", sales: 4000, revenue: 2400 },
  { month: "Feb", sales: 3000, revenue: 1398 },
  { month: "Mar", sales: 2000, revenue: 9800 },
  { month: "Apr", sales: 2780, revenue: 3908 },
  { month: "May", sales: 1890, revenue: 4800 },
  { month: "Jun", sales: 2390, revenue: 3800 },
  { month: "Jul", sales: 3490, revenue: 4300 },
]

export default function ReportsPage() {
  const t = useTranslations("reports")
  const commonT = useTranslations("common")
  const locale = useLocale()

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("dateRange")}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("Exporting PDF...")}
              className="h-9 gap-1.5 text-xs font-semibold"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{t("exportPDF")}</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.success("Exporting Excel...")}
              className="h-9 gap-1.5 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t("exportExcel")}</span>
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-200">
              {t("salesReport")}
            </CardTitle>
          </CardHeader>
          <CardContent className="h-80 pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockReportData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-slate-100 dark:stroke-slate-800/40" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    borderColor: "#e2e8f0",
                    borderRadius: "8px",
                    fontSize: "11px",
                    color: "#1e293b",
                  }}
                />
                <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-200">
              {t("generateReport")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Select date ranges and filters to generate customized performance summaries of invoices, sales orders, leads opportunites, and users activities.
            </p>
            <Button className="w-full gap-2 text-xs font-semibold h-10 cursor-pointer">
              <BarChart2 className="h-4 w-4" />
              <span>{t("generateReport")}</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
