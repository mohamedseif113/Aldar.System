"use client"

import { ColumnDef } from "@tanstack/react-table"
import { User } from "@/types/api.types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Link } from "@/i18n/navigation"
import { Checkbox } from "@/components/ui/checkbox"

interface ColumnsProps {
  onDelete: (id: string) => void
  locale: string
  t: (key: string) => string
  commonT: (key: string) => string
}

export function getUserColumns({
  onDelete,
  locale,
  t,
  commonT,
}: ColumnsProps): ColumnDef<User>[] {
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
      header: t("fullName"),
      cell: ({ row }) => (
        <div className="font-semibold text-slate-800 dark:text-slate-200">
          {row.getValue("name")}
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: t("email"),
    },
    {
      accessorKey: "role",
      header: t("role"),
      cell: ({ row }) => {
        const role = row.getValue("role") as string
        return (
          <span className="capitalize px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-700 dark:text-slate-300 font-medium text-[11px]">
            {t(role)}
          </span>
        )
      },
    },
    {
      accessorKey: "department",
      header: t("department"),
    },
    {
      accessorKey: "status",
      header: t("status"),
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <Badge variant={status === "active" ? "success" : "destructive"}>
            {commonT(status)}
          </Badge>
        )
      },
    },
    {
      id: "actions",
      header: commonT("actions"),
      cell: ({ row }) => {
        const user = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={locale === "ar" ? "start" : "end"}>
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href={`/users/${user.id}`} className="flex items-center gap-2 w-full text-xs">
                  <Edit2 className="h-3.5 w-3.5" />
                  <span>{commonT("edit")}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(user.id)}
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
