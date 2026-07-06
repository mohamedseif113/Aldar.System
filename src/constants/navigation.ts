import {
  LayoutDashboard,
  Users,
  FolderKanban,
  ShoppingCart,
  FileText,
  BarChart3,
  Settings,
  UserCircle,
  Handshake,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  children?: Omit<NavItem, "icon" | "children">[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navigationConfig: NavGroup[] = [
  {
    label: "nav.main",
    items: [
      {
        title: "nav.dashboard",
        href: "",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "nav.management",
    items: [
      {
        title: "nav.crm",
        href: "/crm",
        icon: Handshake,
        children: [
          { title: "crm.dashboard", href: "/crm/dashboard" },
          { title: "crm.leads", href: "/crm/leads" },
          { title: "crm.pipeline", href: "/crm/pipeline" },
        ],
      },
      {
        title: "nav.users",
        href: "/users",
        icon: Users,
        children: [
          { title: "users.allUsers", href: "/users" },
          { title: "users.addUser", href: "/users/create" },
        ],
      },
      {
        title: "nav.projects",
        href: "/projects",
        icon: FolderKanban,
        children: [
          { title: "projects.title", href: "/projects" },
          { title: "projects.addProject", href: "/projects/create" },
        ],
      },
      {
        title: "nav.orders",
        href: "/orders",
        icon: ShoppingCart,
        badge: "12",
      },
      {
        title: "nav.invoices",
        href: "/invoices",
        icon: FileText,
      },
    ],
  },
  {
    label: "nav.analytics",
    items: [
      {
        title: "nav.reports",
        href: "/reports",
        icon: BarChart3,
      },
    ],
  },
  {
    label: "nav.system",
    items: [
      {
        title: "nav.settings",
        href: "/settings",
        icon: Settings,
      },
      {
        title: "nav.profile",
        href: "/profile",
        icon: UserCircle,
      },
    ],
  },
];
