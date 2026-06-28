"use client"

import PageHeader from "@/components/shared/PageHeader"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuthStore } from "@/store/useAuthStore"
import { getInitials } from "@/lib/utils"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import { Camera, Save } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuthStore()
  const t = useTranslations("profile")
  const commonT = useTranslations("common")

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(t("profileUpdated"))
  }

  if (!user) return null

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("profileUpdated")}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left avatar card */}
        <Card className="col-span-1">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
            <div className="relative group cursor-pointer">
              <Avatar className="h-24 w-24 border-4 border-white dark:border-slate-800 shadow-xl">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-blue-500 text-white font-bold text-2xl">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-slate-800 dark:text-white text-base">
                {user.name}
              </h3>
              <p className="text-xs text-slate-400 capitalize">{user.role}</p>
            </div>
            <Button variant="outline" size="sm" className="h-8 text-xs font-semibold cursor-pointer">
              {t("changeAvatar")}
            </Button>
          </CardContent>
        </Card>

        {/* Right edit card form */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-bold">{t("editProfile")}</CardTitle>
            <CardDescription className="text-xs">
              Update your personal credentials and location parameters.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="profName" className="text-xs font-semibold">Full Name</Label>
                  <Input id="profName" defaultValue={user.name} className="h-10 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profEmail" className="text-xs font-semibold">Email Address</Label>
                  <Input id="profEmail" type="email" defaultValue={user.email} className="h-10 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profBio" className="text-xs font-semibold">{t("bio")}</Label>
                  <Input id="profBio" defaultValue="Senior Frontend Architect at Aldar ERP Systems." className="h-10 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="profAddress" className="text-xs font-semibold">{t("address")}</Label>
                  <Input id="profAddress" defaultValue="Olaya Street" className="h-10 text-sm" />
                </div>
              </div>
              <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                <Button type="submit" className="h-10 gap-1.5 text-xs font-semibold cursor-pointer">
                  <Save className="h-4 w-4" />
                  <span>{commonT("save")}</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
