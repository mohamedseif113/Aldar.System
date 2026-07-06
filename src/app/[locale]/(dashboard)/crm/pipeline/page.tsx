"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { crmService, Lead } from "@/services/crm.service"
import PipelineKanban from "@/features/crm/components/PipelineKanban"
import PageHeader from "@/components/shared/PageHeader"
import LoadingSkeleton from "@/components/shared/LoadingSkeleton"
import LeadForm, { LeadFormData } from "@/features/crm/components/LeadForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Plus, RefreshCw, AlertCircle } from "lucide-react"
import { useTranslations } from "next-intl"
import { toast } from "sonner"

export default function PipelinePage() {
  const t = useTranslations("crm")
  const commonT = useTranslations("common")
  const queryClient = useQueryClient()

  // Sheet states for inline editing from the kanban board
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  // Fetch leads
  const {
    data: leads = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["crm-leads"],
    queryFn: () => crmService.getLeads(),
  })

  // Mutation for moving stages
  const updateStageMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: Lead["status"] }) =>
      crmService.updateLead(id, { status }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["crm-leads"] })
      queryClient.invalidateQueries({ queryKey: ["crm-stats"] })
      queryClient.invalidateQueries({ queryKey: ["crm-pipeline-stages"] })
      queryClient.invalidateQueries({ queryKey: ["crm-activities"] })

      // Custom notification based on transition
      if (variables.status === "won") {
        toast.success(`🎉 Congratulations! Deal Won for ${data.name} (${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(data.value)})!`)
      } else if (variables.status === "lost") {
        toast.error(`Deal Lost: ${data.name}`)
      } else {
        toast.info(`Stage updated: ${data.name} is now in "${t(`stages.${variables.status}`)}"`)
      }
    },
    onError: () => {
      toast.error(commonT("serverErrorMessage"))
    },
  })

  // Mutation for editing lead details
  const updateLeadMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Lead> }) =>
      crmService.updateLead(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-leads"] })
      queryClient.invalidateQueries({ queryKey: ["crm-stats"] })
      queryClient.invalidateQueries({ queryKey: ["crm-pipeline-stages"] })
      queryClient.invalidateQueries({ queryKey: ["crm-activities"] })
      toast.success(t("leadUpdated"))
      setIsSheetOpen(false)
      setSelectedLead(null)
    },
    onError: () => {
      toast.error(commonT("serverErrorMessage"))
    },
  })

  const handleUpdateStage = (id: string, newStage: Lead["status"]) => {
    updateStageMutation.mutate({ id, status: newStage })
  }

  const handleEditLead = (lead: Lead | null) => {
    setSelectedLead(lead)
    setIsSheetOpen(true)
  }

  const handleSheetClose = () => {
    setIsSheetOpen(false)
    setSelectedLead(null)
  }

  const handleUpdateDetails = async (formData: LeadFormData) => {
    if (selectedLead) {
      await updateLeadMutation.mutateAsync({
        id: selectedLead.id,
        data: formData,
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={t("pipelineTitle")}
        description={t("pipelineOverview")}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="h-9 gap-1.5 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-850 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>{commonT("update")}</span>
            </Button>
            <Button onClick={() => handleEditLead(null)} size="sm" className="h-9 gap-1.5 text-xs font-semibold cursor-pointer">
              <Plus className="h-3.5 w-3.5" />
              <span>{t("addLead")}</span>
            </Button>
          </div>
        }
      />

      {/* Kanban Board Container */}
      {isError ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-center space-y-4">
          <AlertCircle className="h-10 w-10 text-red-500" />
          <h3 className="text-base font-bold text-slate-800 dark:text-white">
            Failed to load Deals Pipeline
          </h3>
          <Button onClick={() => refetch()} size="sm" className="h-9 text-xs">
            {commonT("tryAgain")}
          </Button>
        </div>
      ) : isLoading ? (
        <div className="space-y-6">
          <LoadingSkeleton variant="cards" />
          <LoadingSkeleton variant="table" />
        </div>
      ) : (
        <PipelineKanban
          leads={leads}
          onUpdateStage={handleUpdateStage}
          onEditLead={handleEditLead}
        />
      )}

      {/* Edit Drawer Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-md overflow-y-auto">
          <SheetHeader className="pb-4">
            <SheetTitle className="text-base font-bold">
              {selectedLead ? t("editLead") : t("addLead")}
            </SheetTitle>
            <SheetDescription className="text-xs">
              Review and adjust details for this opportunity.
            </SheetDescription>
          </SheetHeader>
          <div className="pt-2">
            {selectedLead ? (
              <LeadForm
                initialData={selectedLead}
                onSubmit={handleUpdateDetails}
                onCancel={handleSheetClose}
              />
            ) : (
              <LeadForm
                onSubmit={async (data) => {
                  await crmService.createLead(data)
                  queryClient.invalidateQueries({ queryKey: ["crm-leads"] })
                  queryClient.invalidateQueries({ queryKey: ["crm-stats"] })
                  queryClient.invalidateQueries({ queryKey: ["crm-pipeline-stages"] })
                  queryClient.invalidateQueries({ queryKey: ["crm-activities"] })
                  toast.success(t("leadCreated"))
                  setIsSheetOpen(false)
                }}
                onCancel={handleSheetClose}
              />
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
