"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  PanelLeftClose,
  PanelLeft,
  Command,
  ChevronsUpDown,
  Plus,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems, navSections } from "@/lib/nav";
import { useApp } from "@/components/app-store";
import { useOutlook } from "@/components/integrations/outlook";
import { Avatar } from "@/components/ui/avatar";
import { personById, CURRENT_USER_ID } from "@/lib/data";

export function Sidebar() {
  const pathname = usePathname();
  const { account, signOut } = useOutlook();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch {
      /* ignore */
    }
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      /* ignore */
    }
    window.location.href = "/login";
  };
  const { sidebarCollapsed, toggleSidebar, setCommandOpen, openQuickAdd } =
    useApp();
  const me = personById(CURRENT_USER_ID);

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 264 }}
      transition={{ type: "spring", stiffness: 400, damping: 34 }}
      className="relative z-30 hidden h-screen shrink-0 flex-col border-r border-border bg-surface/60 md:flex"
    >
      {/* Workspace switcher */}
      <div className="flex items-center gap-2 px-3 py-3.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-fuchsia-500 text-sm font-bold text-white shadow-lg shadow-primary/25">
          N
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-1 items-center justify-between overflow-hidden rounded-lg px-1 py-1 text-left hover:bg-secondary/60"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Zafco Group</p>
                <p className="truncate text-xs text-muted-foreground">
                  Business OS
                </p>
              </div>
              <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Search / command trigger */}
      <div className="px-3 pb-2">
        <button
          onClick={() => setCommandOpen(true)}
          className={cn(
            "group flex h-9 w-full items-center gap-2 rounded-lg border border-border bg-background/50 px-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground",
            sidebarCollapsed && "justify-center px-0"
          )}
        >
          <Command className="h-4 w-4 shrink-0" />
          {!sidebarCollapsed && (
            <>
              <span className="flex-1 text-left">Search…</span>
              <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] font-medium">
                ⌘K
              </kbd>
            </>
          )}
        </button>
      </div>

      {/* Nav */}
      <nav className="no-scrollbar flex-1 space-y-4 overflow-y-auto px-3 py-2">
        {navSections.map((section) => (
          <div key={section}>
            {!sidebarCollapsed && (
              <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                {section}
              </p>
            )}
            <div className="space-y-0.5">
              {navItems
                .filter((i) => i.section === section)
                .map((item) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(item.href + "/");
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                        sidebarCollapsed && "justify-center px-0"
                      )}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      {active && (
                        <motion.span
                          layoutId="sidebar-active"
                          className="absolute left-0 h-5 w-0.5 rounded-r-full bg-primary"
                        />
                      )}
                      <Icon
                        className={cn(
                          "h-[18px] w-[18px] shrink-0",
                          active && "text-primary"
                        )}
                      />
                      {!sidebarCollapsed && (
                        <span className="flex-1 truncate">{item.label}</span>
                      )}
                      {!sidebarCollapsed && item.badge && (
                        <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                          {item.badge}
                        </span>
                      )}
                      {sidebarCollapsed && item.badge && (
                        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </Link>
                  );
                })}
            </div>
          </div>
        ))}
      </nav>

      {/* Quick add + footer */}
      <div className="border-t border-border p-3">
        <button
          onClick={() => openQuickAdd("task")}
          className={cn(
            "mb-3 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground shadow-sm transition-all hover:brightness-110 active:scale-[0.98]",
            sidebarCollapsed && "px-0"
          )}
        >
          <Plus className="h-4 w-4" />
          {!sidebarCollapsed && "Quick Add"}
        </button>

        <div className="flex items-center gap-2">
          <Avatar name={account?.name ?? me.name} size="sm" />
          {!sidebarCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">
                {account?.name ?? me.name}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {account?.username ?? me.role}
              </p>
            </div>
          )}
          {!sidebarCollapsed && (
            <button
              onClick={handleLogout}
              className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={toggleSidebar}
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
            title="Toggle sidebar (⌘B)"
          >
            {sidebarCollapsed ? (
              <PanelLeft className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
