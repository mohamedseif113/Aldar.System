"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useTranslations } from "next-intl"

export default function ProgressCards() {
  const t = useTranslations("dashboard")

  const goals = [
    { name: t("projectProgress"), value: 78, color: "bg-indigo-600" },
    { name: t("taskCompletion"), value: 92, color: "bg-emerald-500" },
    { name: t("activeProjects"), value: 45, color: "bg-blue-500" },
  ]

  return (
    <Card className="col-span-1">
      <CardHeader className="pb-4">
        <CardTitle className="text-base font-bold text-slate-800 dark:text-slate-200">
          {t("performance")}
        </CardTitle>
      </CardHeader>
      <CardContent className="h-80 flex flex-col justify-around py-4">
        {goals.map((goal) => (
          <div key={goal.name} className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600 dark:text-slate-400">
                {goal.name}
              </span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                {goal.value}%
              </span>
            </div>
            <Progress value={goal.value} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
