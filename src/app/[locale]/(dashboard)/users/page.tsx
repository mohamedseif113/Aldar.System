"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { usersService } from "@/services/users.service"
import { DataTable } from "@/components/shared/DataTable"
import { getUserColumns } from "@/features/users/components/UserColumns"
import PageHeader from "@/components/shared/PageHeader"
import LoadingSkeleton from "@/components/shared/LoadingSkeleton"
import ConfirmDialog from "@/components/shared/ConfirmDialog"
import { Button } from "@/components/ui/button"
import { Plus, RefreshCw, AlertCircle } from "lucide-react"
import { useTranslations, useLocale } from "next-intl"
import { Link } from "@/i18n/navigation"
import { toast } from "sonner"

export default function UsersPage() {
  const t = useTranslations("users")
  const commonT = useTranslations("common")
  const locale = useLocale()
  const queryClient = useQueryClient()

  const [deleteId, setDeleteId] = useState<string | null>(null)

  const {
    data: paginatedResponse,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => usersService.getUsers(),
  })

  const deleteMutation = useMutation({
    mutationFn: usersService.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      toast.success(t("userDeleted"))
      setDeleteId(null)
    },
    onError: () => {
      toast.error(commonT("serverErrorMessage"))
    },
  })

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteMutation.mutate(deleteId)
    }
  }

  const columns = getUserColumns({
    onDelete: (id) => setDeleteId(id),
    locale,
    t,
    commonT,
  })

  const usersData = paginatedResponse?.data || []

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("allUsers")}
        action={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="h-9 gap-1.5 text-xs font-semibold"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>{commonT("update")}</span>
            </Button>
            <Button asChild size="sm" className="h-9 gap-1.5 text-xs font-semibold cursor-pointer">
              <Link href="/users/create">
                <Plus className="h-3.5 w-3.5" />
                <span>{t("addUser")}</span>
              </Link>
            </Button>
          </div>
        }
      />

      {isError ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] text-center space-y-4">
          <AlertCircle className="h-10 w-10 text-red-500" />
          <h3 className="text-base font-bold text-slate-805 dark:text-white">
            Failed to load users
          </h3>
          <Button onClick={() => refetch()} size="sm" className="h-9 text-xs">
            Try Again
          </Button>
        </div>
      ) : isLoading ? (
        <LoadingSkeleton variant="table" />
      ) : (
        <DataTable
          columns={columns}
          data={usersData}
          searchKey="name"
          onExport={() => toast.success("Export started...")}
        />
      )}

      <ConfirmDialog
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title={t("deleteUser")}
        description={t("confirmDelete")}
        isLoading={deleteMutation.isPending}
      />
    </div>
  )
}
