"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { usersService } from "@/services/users.service"
import UserForm from "@/features/users/components/UserForm"
import PageHeader from "@/components/shared/PageHeader"
import { useTranslations } from "next-intl"

import { UserFormData } from "@/features/users/schemas/user.schema"

export default function CreateUserPage() {
  const t = useTranslations("users")
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: usersService.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
    },
  })

  const handleSubmit = async (data: UserFormData) => {
    await createMutation.mutateAsync(data)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("addUser")}
        description={t("editUser")}
      />
      <UserForm onSubmit={handleSubmit} />
    </div>
  )
}
