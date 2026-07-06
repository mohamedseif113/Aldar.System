"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Lead } from "@/services/crm.service"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"

interface ColumnsProps {
  onEdit: (lead: Lead) => void
  onDelete: (id: string) => void
  locale: string
  t: (key: string) => string
  commonT: (key: string) => string
}

export function getLeadColumns({
  onEdit,
  onDelete,
  locale,
  t,
  commonT,
}: ColumnsProps): ColumnDef<Lead>[] {
  const isRtl = locale === "ar"

  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "name",
      header: t("leadName"),
      cell: ({ row }) => {
        const lead = row.original
        return (
          <div className="flex flex-col">
            <span className="font-semibold text-slate-900 dark:text-white">
              {lead.name}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
              {lead.company}
            </span>
          </div>
        )
      },
    },
    {
      accessorKey: "value",
      header: t("value"),
      cell: ({ row }) => {
        const value = row.getValue("value") as number
        const formatted = new Intl.NumberFormat(isRtl ? "ar-AE" : "en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(value)
        return (
          <span className="font-semibold text-slate-900 dark:text-white">
            {formatted}
          </span>
        )
      },
    },
    {
      accessorKey: "status",
      header: t("status"),
      cell: ({ row }) => {
        const status = row.getValue("status") as Lead["status"]
        
        let variant: "default" | "secondary" | "destructive" | "outline" | "success" | "warning" = "default"
        if (status === "won") variant = "success"
        else if (status === "lost") variant = "destructive"
        else if (status === "negotiation") variant = "warning"
        else if (status === "proposal") variant = "default"
        else if (status === "qualified") variant = "secondary"
        else variant = "outline"

        return (
          <Badge variant={variant} className="capitalize text-[10px] font-bold px-2 py-0.5">
            {t(`stages.${status}`)}
          </Badge>
        )
      },
    },
    {
      accessorKey: "source",
      header: t("source"),
      cell: ({ row }) => {
        const source = row.getValue("source") as Lead["source"]
        return (
          <span className="text-slate-600 dark:text-slate-400 text-xs font-medium bg-slate-50 dark:bg-slate-800/40 px-2 py-0.5 rounded border border-slate-100 dark:border-slate-800">
            {t(`sources.${source}`)}
          </span>
        )
      },
    },
    {
      accessorKey: "owner",
      header: t("owner"),
      cell: ({ row }) => {
        const owner = row.getValue("owner") as string
        return (
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center text-[10px] font-bold">
              {owner.split(" ").map((n) => n[0]).join("").toUpperCase()}
            </div>
            <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">{owner}</span>
          </div>
        )
      },
    },
    {
      id: "contact",
      header: t("leadDetails"),
      cell: ({ row }) => {
        const lead = row.original
        return (
          <div className="flex flex-col space-y-0.5">
            <span className="text-slate-600 dark:text-slate-400 text-xs">{lead.email}</span>
            <span className="text-slate-400 dark:text-slate-500 text-[10px]">{lead.phone}</span>
          </div>
        )
      },
    },
    {
      id: "actions",
      header: commonT("actions"),
      cell: ({ row }) => {
        const lead = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={isRtl ? "start" : "end"}>
              <DropdownMenuItem
                onClick={() => onEdit(lead)}
                className="flex items-center gap-2 cursor-pointer text-xs"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>{commonT("edit")}</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(lead.id)}
                className="flex items-center gap-2 text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-950/20 cursor-pointer text-xs"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{commonT("delete")}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]
}
