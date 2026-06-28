"use client"

import { useState } from "react"
import PageHeader from "@/components/shared/PageHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Plus, Grid, List, FolderKanban, Calendar, AlertCircle } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { formatCurrency, formatDate } from "@/lib/utils"

// Mock projects
const mockProjects = [
  {
    id: "PRJ-001",
    name: "HVAC Installation Central Mall",
    description: "Installation and supply of central AC chillers and ductwork for central shopping mall complex.",
    status: "in_progress",
    priority: "high",
    progress: 68,
    startDate: "2024-10-01",
    endDate: "2025-05-30",
    budget: 850000,
    team: ["Ahmed Hassan", "Sarah Johnson", "Omar Khalil"],
  },
  {
    id: "PRJ-002",
    name: "Al-Hamra Residential AC Fitting",
    description: "Residential split-unit fitting and duct installation for 12 Al-Hamra luxury apartments.",
    status: "completed",
    priority: "medium",
    progress: 100,
    startDate: "2024-05-15",
    endDate: "2024-09-30",
    budget: 140000,
    team: ["Mohammed Ali", "Emily Chen"],
  },
  {
    id: "PRJ-003",
    name: "Hospital AC Vent Maintenance",
    description: "Scheduled maintenance, disinfection, and duct cleaning of ventilation system at City General Hospital.",
    status: "on_hold",
    priority: "high",
    progress: 45,
    startDate: "2024-11-10",
    endDate: "2025-02-15",
    budget: 72000,
    team: ["Omar Khalil", "Jessica Brown"],
  },
  {
    id: "PRJ-004",
    name: "Engineering Office Split Upgrade",
    description: "Replacement of obsolete window units with high-efficiency VRF systems at HQ design offices.",
    status: "not_started",
    priority: "low",
    progress: 0,
    startDate: "2025-01-20",
    endDate: "2025-03-10",
    budget: 45000,
    team: ["Ahmed Hassan", "Mohammed Ali"],
  },
]

export default function ProjectsPage() {
  const t = useTranslations("projects")
  const commonT = useTranslations("common")
  const locale = useLocale()
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in_progress":
        return <Badge variant="default">{t("inProgress")}</Badge>
      case "completed":
        return <Badge variant="success">{t("completed")}</Badge>
      case "on_hold":
        return <Badge variant="warning">{t("onHold")}</Badge>
      case "not_started":
        return <Badge variant="outline">{t("notStarted")}</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">{t("high")}</Badge>
      case "medium":
        return <Badge variant="warning">{t("medium")}</Badge>
      case "low":
        return <Badge variant="secondary">{t("low")}</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("team")}
        action={
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-lg p-0.5 bg-slate-50 dark:bg-slate-900">
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setViewMode("grid")}
                className="h-8 w-8 p-0 cursor-pointer"
              >
                <Grid className="h-4 w-4" />
                <span className="sr-only">Grid View</span>
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setViewMode("list")}
                className="h-8 w-8 p-0 cursor-pointer"
              >
                <List className="h-4 w-4" />
                <span className="sr-only">List View</span>
              </Button>
            </div>
            <Button size="sm" className="h-9 gap-1.5 text-xs font-semibold cursor-pointer">
              <Plus className="h-3.5 w-3.5" />
              <span>{t("addProject")}</span>
            </Button>
          </div>
        }
      />

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded">
                      {project.id}
                    </span>
                    <h3 className="font-bold text-slate-800 dark:text-white text-base">
                      {project.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {getStatusBadge(project.status)}
                    {getPriorityBadge(project.priority)}
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {project.description}
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                    <span>{t("progress")}</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{formatDate(project.endDate, locale)}</span>
                  </div>
                  <div className="font-bold text-slate-800 dark:text-white">
                    {formatCurrency(project.budget, locale)}
                  </div>
                </div>

                {/* Team members */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-slate-400 font-medium">{t("team")}:</span>
                  <div className="flex -space-x-1.5 overflow-hidden">
                    {project.team.map((member) => (
                      <div
                        key={member}
                        title={member}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900 border-2 border-white dark:border-slate-900 text-[10px] font-bold text-indigo-700 dark:text-indigo-300"
                      >
                        {member.split(" ").map((n) => n[0]).join("")}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <table className="w-full text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4 text-left">{t("projectName")}</th>
                <th className="py-3 px-4 text-left">{commonT("status")}</th>
                <th className="py-3 px-4 text-left">{t("priority")}</th>
                <th className="py-3 px-4 text-left">{t("progress")}</th>
                <th className="py-3 px-4 text-left">{t("endDate")}</th>
                <th className="py-3 px-4 text-right">{t("budget")}</th>
              </tr>
            </thead>
            <tbody>
              {mockProjects.map((project) => (
                <tr key={project.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="py-3.5 px-4 font-bold text-slate-800 dark:text-white">
                    {project.name}
                  </td>
                  <td className="py-3.5 px-4">{getStatusBadge(project.status)}</td>
                  <td className="py-3.5 px-4">{getPriorityBadge(project.priority)}</td>
                  <td className="py-3.5 px-4 w-32">
                    <div className="flex items-center gap-2">
                      <Progress value={project.progress} className="h-1.5 flex-1" />
                      <span className="font-semibold">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{formatDate(project.endDate, locale)}</td>
                  <td className="py-3.5 px-4 text-right font-bold text-slate-800 dark:text-white">
                    {formatCurrency(project.budget, locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
