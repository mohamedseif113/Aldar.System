"use client"

import { use } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { usersService } from "@/services/users.service"
import UserForm from "@/features/users/components/UserForm"
import PageHeader from "@/components/shared/PageHeader"
import LoadingSkeleton from "@/components/shared/LoadingSkeleton"
import { useTranslations } from "next-intl"
import { AlertCircle } from "lucide-react"
import { UserFormData } from "@/features/users/schemas/user.schema"

interface EditUserPageProps {
  params: Promise<{ id: string }>
}

export default function EditUserPage({ params }: EditUserPageProps) {
  const { id } = use(params)
  const t = useTranslations("users")
  const queryClient = useQueryClient()

  const { data: user, isLoading, isError } = useQuery({
    queryKey: ["user", id],
    queryFn: () => usersService.getUser(id),
  })

  const updateMutation = useMutation({
    mutationFn: (data: Partial<UserFormData>) => usersService.updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      queryClient.invalidateQueries({ queryKey: ["user", id] })
    },
  })

  const handleSubmit = async (data: UserFormData) => {
    await updateMutation.mutateAsync(data)
  }

  if (isLoading) {
    return <LoadingSkeleton variant="form" />
  }

  if (isError || !user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] text-center space-y-4">
        <AlertCircle className="h-10 w-10 text-red-500" />
        <h3 className="text-base font-bold text-slate-805 dark:text-white">
          User not found
        </h3>
      </div>
    )
  }

  const initialFormData = {
    name: user.name,
    email: user.email,
    phone: user.phone || "",
    role: user.role as UserFormData["role"],
    department: user.department,
    status: user.status as UserFormData["status"],
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("editUser")}
        description={user.name}
      />
      <UserForm initialData={initialFormData} onSubmit={handleSubmit} />
    </div>
  )
}
