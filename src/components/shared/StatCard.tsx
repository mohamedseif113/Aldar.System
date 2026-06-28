"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
  trend?: {
    value: number
    label?: string
  }
  color?: "indigo" | "blue" | "emerald" | "amber" | "red" | "purple"
  className?: string
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  color = "indigo",
  className,
}: StatCardProps) {
  const isPositive = trend && trend.value >= 0

  return (
    <Card className={cn("overflow-hidden relative group", className)}>
      {/* Decorative vertical gradient strip on the side depending on theme color */}
      <div
        className={cn(
          "absolute top-0 bottom-0 w-1",
          {
            "bg-indigo-500": color === "indigo",
            "bg-blue-500": color === "blue",
            "bg-emerald-500": color === "emerald",
            "bg-amber-500": color === "amber",
            "bg-red-500": color === "red",
            "bg-purple-500": color === "purple",
          }
        )}
      />

      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {title}
            </span>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {value}
            </div>
          </div>
          <div
            className={cn(
              "p-2.5 rounded-xl transition-all duration-300 group-hover:scale-110 shadow-sm",
              {
                "bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400":
                  color === "indigo",
                "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400":
                  color === "blue",
                "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400":
                  color === "emerald",
                "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400":
                  color === "amber",
                "bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400":
                  color === "red",
                "bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400":
                  color === "purple",
              }
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        </div>

        {/* Growth/Trend indicator or Sub-description */}
        {(trend || description) && (
          <div className="mt-4 flex items-center gap-1.5 text-xs">
            {trend && (
              <div
                className={cn(
                  "flex items-center gap-0.5 font-bold px-1.5 py-0.5 rounded",
                  isPositive
                    ? "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400"
                    : "bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400"
                )}
              >
                {isPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>{Math.abs(trend.value)}%</span>
              </div>
            )}
            {description && (
              <span className="text-slate-400 dark:text-slate-500 font-medium">
                {description}
              </span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
