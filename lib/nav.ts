import {
  LayoutDashboard,
  Inbox,
  CircleUser,
  FolderKanban,
  CheckSquare,
  Video,
  Calendar,
  FileText,
  Files,
  Contact,
  Target,
  BadgeCheck,
  BarChart3,
  Users,
  Sparkles,
  Workflow,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
  section?: string;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, section: "Home" },
  { label: "Inbox", href: "/inbox", icon: Inbox, badge: 4, section: "Home" },
  { label: "My Work", href: "/my-work", icon: CircleUser, section: "Home" },

  { label: "Projects", href: "/projects", icon: FolderKanban, section: "Workspace" },
  { label: "Tasks", href: "/tasks", icon: CheckSquare, section: "Workspace" },
  { label: "Meetings", href: "/meetings", icon: Video, section: "Workspace" },
  { label: "Calendar", href: "/calendar", icon: Calendar, section: "Workspace" },
  { label: "Documents", href: "/documents", icon: FileText, section: "Workspace" },
  { label: "Files", href: "/files", icon: Files, section: "Workspace" },

  { label: "CRM", href: "/crm", icon: Contact, section: "Business" },
  { label: "Goals", href: "/goals", icon: Target, section: "Business" },
  { label: "Approvals", href: "/approvals", icon: BadgeCheck, badge: 3, section: "Business" },
  { label: "Reports", href: "/reports", icon: BarChart3, section: "Business" },
  { label: "People", href: "/people", icon: Users, section: "Business" },

  { label: "AI Assistant", href: "/ai", icon: Sparkles, section: "Intelligence" },
  { label: "Automation", href: "/automation", icon: Workflow, section: "Intelligence" },
  { label: "Settings", href: "/settings", icon: Settings, section: "Intelligence" },
];

export const navSections = ["Home", "Workspace", "Business", "Intelligence"] as const;
