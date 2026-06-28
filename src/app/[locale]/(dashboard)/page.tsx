"use client"

import { useQuery } from "@tanstack/react-query"
import { dashboardService } from "@/services/dashboard.service"
import RevenueCard from "@/features/dashboard/components/RevenueCard"
import UsersCard from "@/features/dashboard/components/UsersCard"
import OrdersCard from "@/features/dashboard/components/OrdersCard"
import SalesCard from "@/features/dashboard/components/SalesCard"
import SalesChart from "@/features/dashboard/components/SalesChart"
import PieChart from "@/features/dashboard/components/PieChart"
import ActivityTimeline from "@/features/dashboard/components/ActivityTimeline"
import RecentOrders from "@/features/dashboard/components/RecentOrders"
import ProgressCards from "@/features/dashboard/components/ProgressCards"
import LoadingSkeleton from "@/components/shared/LoadingSkeleton"
import PageHeader from "@/components/shared/PageHeader"
import { useTranslations } from "next-intl"
import { AlertCircle, Calendar, Plus, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const t = useTranslations("dashboard")
  const commonT = useTranslations("common")

  const {
    data: stats,
    isLoading: statsLoading,
    isError: statsError,
    refetch: refetchStats,
  } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: dashboardService.getStats,
  })

  const {
    data: chartData,
    isLoading: chartLoading,
    refetch: refetchChart,
  } = useQuery({
    queryKey: ["dashboard-chart"],
    queryFn: dashboardService.getChartData,
  })

  const {
    data: statusData,
    isLoading: statusLoading,
    refetch: refetchStatus,
  } = useQuery({
    queryKey: ["dashboard-status"],
    queryFn: dashboardService.getOrderStatusData,
  })

  const {
    data: recentOrders,
    isLoading: ordersLoading,
    refetch: refetchOrders,
  } = useQuery({
    queryKey: ["dashboard-orders"],
    queryFn: dashboardService.getRecentOrders,
  })

  const {
    data: activities,
    isLoading: activitiesLoading,
    refetch: refetchActivities,
  } = useQuery({
    queryKey: ["dashboard-activities"],
    queryFn: dashboardService.getRecentActivity,
  })

  const handleRefresh = () => {
    refetchStats()
    refetchChart()
    refetchStatus()
    refetchOrders()
    refetchActivities()
  }

  const isLoading =
    statsLoading ||
    chartLoading ||
    statusLoading ||
    ordersLoading ||
    activitiesLoading

  if (statsError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4">
        <AlertCircle className="h-10 w-10 text-red-500 animate-bounce" />
        <h3 className="text-base font-bold text-slate-800 dark:text-white">
          {t("title")} Error
        </h3>
        <p className="text-xs text-slate-400 max-w-xs">
          Could not load dashboard statistics. Check your server connection.
        </p>
        <Button onClick={handleRefresh} size="sm" className="gap-2 h-9 text-xs">
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Retry</span>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header section with actions */}
      <PageHeader
        title={t("title")}
        description={t("overview")}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              className="h-9 gap-1.5 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-850"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>{commonT("update")}</span>
            </Button>
            <Button size="sm" className="h-9 gap-1.5 text-xs font-semibold">
              <Plus className="h-3.5 w-3.5" />
              <span>{commonT("create")}</span>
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
          {/* Statistical Grid */}
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <RevenueCard value={stats.totalRevenue} growth={stats.revenueGrowth} />
              <UsersCard value={stats.totalUsers} growth={stats.usersGrowth} />
              <OrdersCard value={stats.totalOrders} growth={stats.ordersGrowth} />
              <SalesCard value={stats.totalSales} growth={stats.salesGrowth} />
            </div>
          )}

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {chartData && <SalesChart data={chartData} />}
            {statusData && <PieChart data={statusData} />}
          </div>

          {/* Timeline & Lists Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {recentOrders && <RecentOrders orders={recentOrders} />}
            {activities && <ActivityTimeline activities={activities} />}
            <ProgressCards />
          </div>
        </div>
      )}
    </div>
  )
}
