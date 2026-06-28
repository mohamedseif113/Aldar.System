"use client"

import PageHeader from "@/components/shared/PageHeader"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import { Save } from "lucide-react"

export default function SettingsPage() {
  const t = useTranslations("settings")
  const commonT = useTranslations("common")

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(t("saved"))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("title")}
        description={t("saved")}
      />

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="general">{t("general")}</TabsTrigger>
          <TabsTrigger value="notifications">{t("notifications")}</TabsTrigger>
          <TabsTrigger value="security">{t("security")}</TabsTrigger>
        </TabsList>

        <form onSubmit={handleSave}>
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-bold">{t("general")}</CardTitle>
                <CardDescription className="text-xs">
                  Configure your company metadata profile and system defaults.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-lg">
                <div className="space-y-1.5">
                  <Label htmlFor="companyName" className="text-xs font-semibold">Company Name</Label>
                  <Input id="companyName" defaultValue="Aldar Engineering Systems" className="h-10 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="timezone" className="text-xs font-semibold">{t("timezone")}</Label>
                  <Input id="timezone" defaultValue="GMT+3 (Riyadh)" className="h-10 text-sm" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-bold">{t("notifications")}</CardTitle>
                <CardDescription className="text-xs">
                  Manage notification preferences for email, sms, and system push.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Checkbox id="emailNotif" defaultChecked />
                  <Label htmlFor="emailNotif" className="text-xs cursor-pointer select-none">{t("emailNotifications")}</Label>
                </div>
                <div className="flex items-center gap-3">
                  <Checkbox id="pushNotif" defaultChecked />
                  <Label htmlFor="pushNotif" className="text-xs cursor-pointer select-none">{t("pushNotifications")}</Label>
                </div>
                <div className="flex items-center gap-3">
                  <Checkbox id="smsNotif" />
                  <Label htmlFor="smsNotif" className="text-xs cursor-pointer select-none">{t("smsNotifications")}</Label>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="text-base font-bold">{t("security")}</CardTitle>
                <CardDescription className="text-xs">
                  Change password and configure credentials policies.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 max-w-lg">
                <div className="space-y-1.5">
                  <Label htmlFor="currPass" className="text-xs font-semibold">{t("currentPassword")}</Label>
                  <Input id="currPass" type="password" className="h-10 text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="newPass" className="text-xs font-semibold">{t("newPassword")}</Label>
                  <Input id="newPass" type="password" className="h-10 text-sm" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <div className="mt-6 flex justify-end">
            <Button type="submit" className="h-10 gap-1.5 text-xs font-semibold cursor-pointer">
              <Save className="h-4 w-4" />
              <span>{commonT("save")}</span>
            </Button>
          </div>
        </form>
      </Tabs>
    </div>
  )
}
