"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { crmService, Lead } from "@/services/crm.service"
import { DataTable } from "@/components/shared/DataTable"
import { getLeadColumns } from "@/features/crm/components/LeadColumns"
import PageHeader from "@/components/shared/PageHeader"
import LoadingSkeleton from "@/components/shared/LoadingSkeleton"
import ConfirmDialog from "@/components/shared/ConfirmDialog"
import LeadForm, { LeadFormData } from "@/features/crm/components/LeadForm"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, RefreshCw, AlertCircle, Filter } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { toast } from "sonner"

export default function LeadsPage() {
  const t = useTranslations("crm")
  const commonT = useTranslations("common")
  const locale = useLocale()
  const queryClient = useQueryClient()

  // Filters state
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [sourceFilter, setSourceFilter] = useState<string>("all")

  // Modals/dialogs state
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  // Fetch leads with active filters
  const {
    data: leads = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["crm-leads", statusFilter, sourceFilter],
    queryFn: () =>
      crmService.getLeads({
        status: statusFilter,
        source: sourceFilter,
      }),
  })

  // Mutations
  const createMutation = useMutation({
    mutationFn: crmService.createLead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-leads"] })
      queryClient.invalidateQueries({ queryKey: ["crm-stats"] })
      queryClient.invalidateQueries({ queryKey: ["crm-sources"] })
      queryClient.invalidateQueries({ queryKey: ["crm-pipeline-stages"] })
      queryClient.invalidateQueries({ queryKey: ["crm-activities"] })
      toast.success(t("leadCreated"))
      setIsSheetOpen(false)
    },
    onError: () => {
      toast.error(commonT("serverErrorMessage"))
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Lead> }) =>
      crmService.updateLead(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-leads"] })
      queryClient.invalidateQueries({ queryKey: ["crm-stats"] })
      queryClient.invalidateQueries({ queryKey: ["crm-sources"] })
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

  const deleteMutation = useMutation({
    mutationFn: crmService.deleteLead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-leads"] })
      queryClient.invalidateQueries({ queryKey: ["crm-stats"] })
      queryClient.invalidateQueries({ queryKey: ["crm-sources"] })
      queryClient.invalidateQueries({ queryKey: ["crm-pipeline-stages"] })
      queryClient.invalidateQueries({ queryKey: ["crm-activities"] })
      toast.success(t("leadDeleted"))
      setDeleteId(null)
    },
    onError: () => {
      toast.error(commonT("serverErrorMessage"))
    },
  })

  const handleCreateOrUpdate = async (formData: LeadFormData) => {
    if (selectedLead) {
      await updateMutation.mutateAsync({
        id: selectedLead.id,
        data: formData,
      })
    } else {
      await createMutation.mutateAsync(formData)
    }
  }

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteMutation.mutate(deleteId)
    }
  }

  const handleEditClick = (lead: Lead) => {
    setSelectedLead(lead)
    setIsSheetOpen(true)
  }

  const handleAddClick = () => {
    setSelectedLead(null)
    setIsSheetOpen(true)
  }

  const handleSheetClose = () => {
    setIsSheetOpen(false)
    setSelectedLead(null)
  }

  // Get columns
  const columns = getLeadColumns({
    onEdit: handleEditClick,
    onDelete: (id) => setDeleteId(id),
    locale,
    t,
    commonT,
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title={t("leadsList")}
        description={t("allLeads")}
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
            <Button onClick={handleAddClick} size="sm" className="h-9 gap-1.5 text-xs font-semibold cursor-pointer">
              <Plus className="h-3.5 w-3.5" />
              <span>{t("addLead")}</span>
            </Button>
          </div>
        }
      />

      {/* Filter Row */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-4 rounded-xl shadow-sm flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 shrink-0">
          <Filter className="h-4 w-4" />
          <span>{commonT("filter")}:</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full sm:w-auto">
          {/* Status Filter */}
          <div className="w-full sm:w-[180px]">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder={t("status")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">{commonT("all")}</SelectItem>
                <SelectItem value="lead" className="text-xs">{t("stages.lead")}</SelectItem>
                <SelectItem value="contacted" className="text-xs">{t("stages.contacted")}</SelectItem>
                <SelectItem value="qualified" className="text-xs">{t("stages.qualified")}</SelectItem>
                <SelectItem value="proposal" className="text-xs">{t("stages.proposal")}</SelectItem>
                <SelectItem value="negotiation" className="text-xs">{t("stages.negotiation")}</SelectItem>
                <SelectItem value="won" className="text-xs">{t("stages.won")}</SelectItem>
                <SelectItem value="lost" className="text-xs">{t("stages.lost")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Source Filter */}
          <div className="w-full sm:w-[180px]">
            <Select value={sourceFilter} onValueChange={setSourceFilter}>
              <SelectTrigger className="h-9 text-xs">
                <SelectValue placeholder={t("source")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="text-xs">{commonT("all")}</SelectItem>
                <SelectItem value="website" className="text-xs">{t("sources.website")}</SelectItem>
                <SelectItem value="referral" className="text-xs">{t("sources.referral")}</SelectItem>
                <SelectItem value="linkedin" className="text-xs">{t("sources.linkedin")}</SelectItem>
                <SelectItem value="email" className="text-xs">{t("sources.email")}</SelectItem>
                <SelectItem value="cold-call" className="text-xs">{t("sources.cold-call")}</SelectItem>
                <SelectItem value="advertisement" className="text-xs">{t("sources.advertisement")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {isError ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-center space-y-4">
          <AlertCircle className="h-10 w-10 text-red-500" />
          <h3 className="text-base font-bold text-slate-800 dark:text-white">
            Failed to load CRM leads
          </h3>
          <Button onClick={() => refetch()} size="sm" className="h-9 text-xs">
            {commonT("tryAgain")}
          </Button>
        </div>
      ) : isLoading ? (
        <LoadingSkeleton variant="table" />
      ) : (
        <DataTable
          columns={columns}
          data={leads}
          searchKey="name"
          onExport={() => toast.success("Export leads list started...")}
        />
      )}

      {/* Add / Edit Sliding Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="sm:max-w-md overflow-y-auto">
          <SheetHeader className="pb-4">
            <SheetTitle className="text-base font-bold">
              {selectedLead ? t("editLead") : t("addLead")}
            </SheetTitle>
            <SheetDescription className="text-xs">
              Fill in the client deal information below.
            </SheetDescription>
          </SheetHeader>
          <div className="pt-2">
            <LeadForm
              initialData={selectedLead || undefined}
              onSubmit={handleCreateOrUpdate}
              onCancel={handleSheetClose}
            />
          </div>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title={t("deleteLead")}
        description={t("confirmDelete")}
        isLoading={deleteMutation.isPending}
      />
    </div>
  )
}
