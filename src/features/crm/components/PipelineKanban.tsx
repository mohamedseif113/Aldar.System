"use client"

import { Lead } from "@/services/crm.service"
import { useTranslations, useLocale } from "next-intl"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Edit2 } from "lucide-react"
import { motion } from "framer-motion"

interface PipelineKanbanProps {
  leads: Lead[]
  onUpdateStage: (id: string, newStage: Lead["status"]) => void
  onEditLead: (lead: Lead) => void
}

const STAGES: { id: Lead["status"]; color: string; border: string; bg: string }[] = [
  { id: "lead", color: "text-slate-500", border: "border-slate-200 dark:border-slate-800", bg: "bg-slate-500/5" },
  { id: "contacted", color: "text-blue-500", border: "border-blue-200 dark:border-blue-900/30", bg: "bg-blue-500/5" },
  { id: "qualified", color: "text-purple-500", border: "border-purple-200 dark:border-purple-900/30", bg: "bg-purple-500/5" },
  { id: "proposal", color: "text-indigo-500", border: "border-indigo-200 dark:border-indigo-900/30", bg: "bg-indigo-500/5" },
  { id: "negotiation", color: "text-amber-500", border: "border-amber-200 dark:border-amber-900/30", bg: "bg-amber-500/5" },
  { id: "won", color: "text-emerald-500", border: "border-emerald-200 dark:border-emerald-900/30", bg: "bg-emerald-500/5" },
  { id: "lost", color: "text-red-500", border: "border-red-200 dark:border-red-900/30", bg: "bg-red-500/5" },
]

export default function PipelineKanban({ leads, onUpdateStage, onEditLead }: PipelineKanbanProps) {
  const t = useTranslations("crm")
  const commonT = useTranslations("common")
  const locale = useLocale()
  const isRtl = locale === "ar"

  const handleMoveStage = (lead: Lead, direction: "forward" | "backward") => {
    const stageIds = STAGES.map((s) => s.id)
    const currentIndex = stageIds.indexOf(lead.status)
    
    if (direction === "forward" && currentIndex < stageIds.length - 1) {
      onUpdateStage(lead.id, stageIds[currentIndex + 1])
    } else if (direction === "backward" && currentIndex > 0) {
      onUpdateStage(lead.id, stageIds[currentIndex - 1])
    }
  }

  // Format currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat(isRtl ? "ar-AE" : "en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(val)
  }

  return (
    <div className="w-full overflow-x-auto pb-4 scrollbar-thin">
      <div className="flex gap-4 min-w-[1200px] h-[calc(100vh-220px)] min-h-[500px]">
        {STAGES.map((stage) => {
          const stageLeads = leads.filter((l) => l.status === stage.id)
          const columnTotal = stageLeads.reduce((acc, curr) => acc + curr.value, 0)
          
          return (
            <div
              key={stage.id}
              className="flex flex-col w-[280px] bg-slate-100/60 dark:bg-slate-900/30 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-3 h-full"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${
                    stage.id === "won" ? "bg-emerald-500" :
                    stage.id === "lost" ? "bg-red-500" :
                    stage.id === "negotiation" ? "bg-amber-500" :
                    stage.id === "proposal" ? "bg-indigo-500" :
                    stage.id === "qualified" ? "bg-purple-500" :
                    stage.id === "contacted" ? "bg-blue-500" : "bg-slate-400"
                  }`} />
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {t(`stages.${stage.id}`)}
                  </h4>
                  <span className="flex h-5 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 px-2 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                    {stageLeads.length}
                  </span>
                </div>
              </div>

              {/* Column Total Value */}
              <div className="mb-3 px-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                  {t("value")}
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {formatCurrency(columnTotal)}
                </span>
              </div>

              {/* Cards Container */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 pl-1 scrollbar-thin">
                {stageLeads.length === 0 ? (
                  <div className="h-20 rounded-lg border border-dashed border-slate-200 dark:border-slate-800/80 flex items-center justify-center text-[10px] text-slate-400">
                    {t("allLeads")} ({commonT("noData")})
                  </div>
                ) : (
                  stageLeads.map((lead) => {
                    const isFirst = lead.status === STAGES[0].id
                    const isLast = lead.status === STAGES[STAGES.length - 1].id

                    return (
                      <motion.div
                        key={lead.id}
                        layoutId={lead.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      >
                        <Card className="hover:shadow-md transition-all duration-200 border border-slate-200/80 dark:border-slate-800/80 group overflow-hidden bg-white dark:bg-slate-950 relative">
                          <CardContent className="p-3.5 space-y-3">
                            {/* Card Header (Lead Name / Edit) */}
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                  {lead.name}
                                </h5>
                                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium truncate">
                                  {lead.company}
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => onEditLead(lead)}
                                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-100 dark:hover:bg-slate-800/50 cursor-pointer"
                              >
                                <Edit2 className="h-3 w-3 text-slate-400 hover:text-slate-600 dark:hover:text-white" />
                              </Button>
                            </div>

                            {/* Deal Value */}
                            <div className="flex items-center gap-1">
                              <span className="text-[11px] font-bold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900/60 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-800">
                                {formatCurrency(lead.value)}
                              </span>
                              <span className="text-[9px] text-slate-400 dark:text-slate-500 capitalize px-1.5 py-0.5 rounded bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                                {t(`sources.${lead.source}`)}
                              </span>
                            </div>

                            {/* Card Footer (Owner & Move Controls) */}
                            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-900/80 pt-2.5 mt-1.5">
                              {/* Owner Initials */}
                              <div className="flex items-center gap-1.5 min-w-0">
                                <div className="h-5 w-5 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-[9px] font-bold shrink-0">
                                  {lead.owner.split(" ").map((n) => n[0]).join("").toUpperCase()}
                                </div>
                                <span className="text-[9px] text-slate-500 truncate dark:text-slate-400 font-medium">
                                  {lead.owner}
                                </span>
                              </div>

                              {/* Progression controls */}
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  disabled={isFirst}
                                  onClick={() => handleMoveStage(lead, "backward")}
                                  className="h-5 w-5 hover:bg-slate-100 dark:hover:bg-slate-800/40 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                  {isRtl ? (
                                    <ChevronRight className="h-3 w-3" />
                                  ) : (
                                    <ChevronLeft className="h-3 w-3" />
                                  )}
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  disabled={isLast}
                                  onClick={() => handleMoveStage(lead, "forward")}
                                  className="h-5 w-5 hover:bg-slate-100 dark:hover:bg-slate-800/40 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                  {isRtl ? (
                                    <ChevronLeft className="h-3 w-3" />
                                  ) : (
                                    <ChevronRight className="h-3 w-3" />
                                  )}
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )
                  })
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
