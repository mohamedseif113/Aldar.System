"use client"

import { useQuery } from "@tanstack/react-query"
import { crmService } from "@/services/crm.service"
import StatCard from "@/components/shared/StatCard"
import PageHeader from "@/components/shared/PageHeader"
import LoadingSkeleton from "@/components/shared/LoadingSkeleton"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTranslations, useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import {
  Users,
  Target,
  DollarSign,
  TrendingUp,
  RefreshCw,
  Plus,
  ArrowUpRight,
  Handshake,
  Activity,
  Briefcase,
  AlertCircle
} from "lucide-react"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts"

export default function CrmDashboardPage() {
  const t = useTranslations("crm")
  const commonT = useTranslations("common")
  const locale = useLocale()
  const isRtl = locale === "ar"

  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
    refetch: refetchStats
  } = useQuery({
    queryKey: ["crm-stats"],
    queryFn: crmService.getStats
  })

  const {
    data: leads,
    isLoading: leadsLoading,
    refetch: refetchLeads
  } = useQuery({
    queryKey: ["crm-leads"],
    queryFn: () => crmService.getLeads()
  })

  const {
    data: sources,
    isLoading: sourcesLoading,
    refetch: refetchSources
  } = useQuery({
    queryKey: ["crm-sources"],
    queryFn: crmService.getLeadSources
  })

  const {
    data: pipelineStages,
    isLoading: stagesLoading,
    refetch: refetchStages
  } = useQuery({
    queryKey: ["crm-pipeline-stages"],
    queryFn: crmService.getPipelineStages
  })

  const {
    data: activities,
    isLoading: activitiesLoading,
    refetch: refetchActivities
  } = useQuery({
    queryKey: ["crm-activities"],
    queryFn: crmService.getRecentActivities
  })

  const handleRefresh = () => {
    refetchStats()
    refetchLeads()
    refetchSources()
    refetchStages()
    refetchActivities()
  }

  const isLoading =
    statsLoading ||
    leadsLoading ||
    sourcesLoading ||
    stagesLoading ||
    activitiesLoading

  if (statsError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
        <AlertCircle className="h-10 w-10 text-red-500 animate-bounce" />
        <h3 className="text-base font-bold text-slate-800 dark:text-white">
          CRM {commonT("loading")} Error
        </h3>
        <p className="text-xs text-slate-400 max-w-xs">
          Could not load CRM dashboard statistics. Check your connection.
        </p>
        <Button onClick={handleRefresh} size="sm" className="gap-2 h-9 text-xs">
          <RefreshCw className="h-3.5 w-3.5" />
          <span>{commonT("tryAgain")}</span>
        </Button>
      </div>
    )
  }

  // Format currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat(isRtl ? "ar-AE" : "en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(val)
  }

  // Get active high value deals (non closed)
  const activeDeals = leads
    ? leads
        .filter((l) => l.status !== "won" && l.status !== "lost")
        .sort((a, b) => b.value - a.value)
        .slice(0, 5)
    : []

  // Map Recharts bar data with localized names
  const localizedBarData = pipelineStages
    ? pipelineStages.map((stage) => ({
        ...stage,
        localizedName: t(`stages.${stage.name}`)
      }))
    : []

  // Map Recharts pie data with localized names
  const localizedPieData = sources
    ? sources.map((src) => ({
        ...src,
        localizedName: t(`sources.${src.name}`)
      }))
    : []

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={t("title")}
        description={t("overview")}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              className="h-9 gap-1.5 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-850 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>{commonT("update")}</span>
            </Button>
            <Button asChild size="sm" className="h-9 gap-1.5 text-xs font-semibold cursor-pointer">
              <Link href="/crm/leads">
                <Plus className="h-3.5 w-3.5" />
                <span>{t("addLead")}</span>
              </Link>
            </Button>
          </div>
        }
      />

      {isLoading ? (
        <div className="space-y-6">
          <LoadingSkeleton variant="cards" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <LoadingSkeleton variant="table" />
            </div>
            <div>
              <LoadingSkeleton variant="form" />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Stats KPI Cards */}
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title={t("totalLeads")}
                value={stats.totalLeads}
                icon={Users}
                trend={{ value: stats.leadsGrowth }}
                color="indigo"
              />
              <StatCard
                title={t("conversionRate")}
                value={`${stats.conversionRate}%`}
                icon={Target}
                trend={{ value: stats.conversionGrowth }}
                color="blue"
              />
              <StatCard
                title={t("pipelineValue")}
                value={formatCurrency(stats.pipelineValue)}
                icon={DollarSign}
                trend={{ value: stats.pipelineGrowth }}
                color="emerald"
              />
              <StatCard
                title={t("winRate")}
                value={`${stats.winRate}%`}
                icon={TrendingUp}
                trend={{ value: stats.winRateGrowth }}
                color="amber"
              />
            </div>
          )}

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Bar Chart: Pipeline Value per Stage */}
            <Card className="lg:col-span-2 overflow-hidden shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {t("pipelineStages")} (USD)
                </CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={localizedBarData}
                    margin={{
                      top: 10,
                      right: isRtl ? 0 : 20,
                      left: isRtl ? 20 : 0,
                      bottom: 5
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                    <XAxis
                      dataKey="localizedName"
                      tick={{ fontSize: 10, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 10, fill: "#94a3b8" }}
                      axisLine={false}
                      tickLine={false}
                      orientation={isRtl ? "right" : "left"}
                      tickFormatter={(val) => `$${val / 1000}k`}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(99, 102, 241, 0.04)" }}
                      formatter={(val: number) => [formatCurrency(val), t("value")]}
                      contentStyle={{
                        backgroundColor: "rgba(255, 255, 255, 0.95)",
                        borderColor: "#e2e8f0",
                        borderRadius: "8px",
                        fontSize: "11px",
                        color: "#1e293b"
                      }}
                    />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="#6366f1">
                      {localizedBarData.map((entry, index) => {
                        let barColor = "#6366f1"
                        if (entry.name === "won") barColor = "#10b981"
                        else if (entry.name === "lost") barColor = "#ef4444"
                        else if (entry.name === "negotiation") barColor = "#f59e0b"
                        return <Cell key={`cell-${index}`} fill={barColor} />
                      })}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Pie Chart: Lead Sources */}
            <Card className="col-span-1 overflow-hidden shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {t("leadSources")}
                </CardTitle>
              </CardHeader>
              <CardContent className="h-80 flex flex-col justify-center">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={localizedPieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                        nameKey="localizedName"
                      >
                        {localizedPieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val: number) => [val, t("totalLeads")]}
                        contentStyle={{
                          backgroundColor: "rgba(255, 255, 255, 0.95)",
                          borderColor: "#e2e8f0",
                          borderRadius: "8px",
                          fontSize: "11px",
                          color: "#1e293b"
                        }}
                      />
                      <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        iconSize={8}
                        wrapperStyle={{ fontSize: "10px" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lower Section: Active Deals & Activity Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Top Active Deals */}
            <Card className="lg:col-span-2 shadow-sm border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 overflow-hidden">
              <CardHeader className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-bold text-slate-850 dark:text-slate-200 flex items-center gap-2">
                    <Briefcase className="h-4.5 w-4.5 text-indigo-500" />
                    <span>{t("topDeals")}</span>
                  </CardTitle>
                  <Button asChild variant="link" className="text-xs p-0 text-indigo-600 dark:text-indigo-400">
                    <Link href="/crm/pipeline">
                      <span>{t("pipeline")}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/30 text-[10px] text-slate-500 font-bold uppercase border-b border-slate-100 dark:border-slate-800">
                        <th className={`px-4 py-3 ${isRtl ? "text-right" : "text-left"}`}>{t("leadName")}</th>
                        <th className={`px-4 py-3 ${isRtl ? "text-right" : "text-left"}`}>{t("value")}</th>
                        <th className={`px-4 py-3 ${isRtl ? "text-right" : "text-left"}`}>{t("status")}</th>
                        <th className={`px-4 py-3 ${isRtl ? "text-right" : "text-left"}`}>{t("owner")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {activeDeals.map((deal) => (
                        <tr key={deal.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 text-xs">
                          <td className="px-4 py-3.5">
                            <div className="flex flex-col">
                              <span className="font-semibold text-slate-900 dark:text-white">{deal.name}</span>
                              <span className="text-[10px] text-slate-400">{deal.company}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white">
                            {formatCurrency(deal.value)}
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 capitalize">
                              {t(`stages.${deal.status}`)}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-slate-600 dark:text-slate-400">
                            {deal.owner}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Activity Feed */}
            <Card className="col-span-1 shadow-sm border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 overflow-hidden">
              <CardHeader className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <CardTitle className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Activity className="h-4.5 w-4.5 text-indigo-500" />
                  <span>{t("recentActivity")}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 h-[300px] overflow-y-auto scrollbar-thin">
                {activities && activities.length > 0 ? (
                  <div className="space-y-4">
                    {activities.map((act) => (
                      <div key={act.id} className="flex items-start gap-3">
                        <div className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 text-white ${
                          act.type === "deal_won" ? "bg-emerald-500" :
                          act.type === "deal_lost" ? "bg-red-500" :
                          act.type === "create" ? "bg-blue-500" : "bg-amber-500"
                        }`}>
                          {act.type === "deal_won" ? <Handshake className="h-3.5 w-3.5" /> : <Activity className="h-3.5 w-3.5" />}
                        </div>
                        <div className="flex-1 space-y-0.5 text-xs">
                          <p className="text-slate-800 dark:text-slate-200 font-medium">
                            <span className="font-bold text-slate-950 dark:text-white mr-1">
                              {act.leadName}
                            </span>
                            <span>{act.action}</span>
                          </p>
                          <span className="text-[10px] text-slate-400 block font-medium">
                            {act.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-400">
                    {commonT("noData")}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
