"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTranslations } from "next-intl"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ActivityItem {
  id: string
  user: string
  action: string
  target: string
  time: string
  type: "create" | "update" | "delete" | "login"
}

interface ActivityTimelineProps {
  activities: ActivityItem[]
}

export default function ActivityTimeline({ activities }: ActivityTimelineProps) {
  const t = useTranslations("dashboard")

  return (
    <Card className="col-span-1">
      <CardHeader className="pb-4">
        <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-200">
          {t("recentActivity")}
        </CardTitle>
      </CardHeader>
      <CardContent className="h-80 overflow-y-auto pr-2">
        <div className="relative border-l border-slate-100 dark:border-slate-800 ml-4 py-2 space-y-6">
          {activities.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-6"
            >
              {/* Dot */}
              <div
                className={cn(
                  "absolute -left-1.5 top-1.5 h-3 w-3 rounded-full border-2 border-white dark:border-slate-900",
                  {
                    "bg-indigo-500": item.type === "create",
                    "bg-blue-500": item.type === "update",
                    "bg-red-500": item.type === "delete",
                    "bg-emerald-500": item.type === "login",
                  }
                )}
              />

              {/* Time */}
              <span className="block text-[10px] text-slate-400 font-medium">
                {item.time}
              </span>

              {/* Action content */}
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {item.user}
                </span>{" "}
                {item.action}{" "}
                <span className="font-medium text-indigo-600 dark:text-indigo-400">
                  {item.target}
                </span>
              </p>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
