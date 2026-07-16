"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  X,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";
import { useApp } from "@/components/app-store";
import { Button } from "@/components/ui/button";
import { notifications as seedNotifications } from "@/lib/data";
import { PriorityFlag } from "@/components/shared/status";

function useCurrentTitle() {
  const pathname = usePathname();
  const match = navItems.find(
    (i) => pathname === i.href || pathname.startsWith(i.href + "/")
  );
  return match?.label ?? "Dashboard";
}

export function Topbar() {
  const { setCommandOpen, openQuickAdd, setMobileNavOpen } = useApp();
  const title = useCurrentTitle();
  const [notifOpen, setNotifOpen] = React.useState(false);
  const unread = seedNotifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/70 px-3 backdrop-blur-xl md:px-5">
      {/* Mobile menu */}
      <button
        onClick={() => setMobileNavOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary/60 md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>

      <div className="flex-1" />

      {/* Search */}
      <button
        onClick={() => setCommandOpen(true)}
        className="hidden h-9 items-center gap-2 rounded-lg border border-border bg-surface/60 px-3 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:flex"
      >
        <Search className="h-4 w-4" />
        <span>Search everything</span>
        <kbd className="rounded border border-border bg-secondary px-1.5 text-[10px]">
          ⌘K
        </kbd>
      </button>
      <button
        onClick={() => setCommandOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary/60 sm:hidden"
      >
        <Search className="h-5 w-5" />
      </button>

      <ThemeToggle />

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setNotifOpen((o) => !o)}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary/60"
        >
          <Bell className="h-5 w-5" />
          {unread > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">
              {unread}
            </span>
          )}
        </button>
        <AnimatePresence>
          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-30"
                onClick={() => setNotifOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="glass-strong absolute right-0 top-11 z-40 w-[360px] overflow-hidden rounded-xl border border-border shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <p className="text-sm font-semibold">Notifications</p>
                  <button className="text-xs text-primary hover:underline">
                    Mark all read
                  </button>
                </div>
                <div className="max-h-[380px] overflow-y-auto">
                  {seedNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "flex gap-3 border-b border-border/60 px-4 py-3 transition-colors hover:bg-secondary/40",
                        !n.read && "bg-primary/[0.04]"
                      )}
                    >
                      <div
                        className={cn(
                          "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                          n.read ? "bg-transparent" : "bg-primary"
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-sm font-medium">
                            {n.title}
                          </p>
                          <PriorityFlag priority={n.priority} showLabel={false} />
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                          {n.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2">
                  <Link
                    href="/inbox"
                    onClick={() => setNotifOpen(false)}
                    className="flex items-center justify-center rounded-lg py-2 text-xs font-medium text-primary hover:bg-secondary/60"
                  >
                    Open Inbox
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <Button
        size="sm"
        className="hidden gap-1.5 sm:inline-flex"
        onClick={() => openQuickAdd("task")}
      >
        <Plus className="h-4 w-4" /> New
      </Button>
    </header>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary/60"
      title="Toggle theme"
    >
      {mounted && theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  );
}

// Mobile navigation drawer
export function MobileNav() {
  const { mobileNavOpen, setMobileNavOpen } = useApp();
  const pathname = usePathname();
  return (
    <AnimatePresence>
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="absolute left-0 top-0 h-full w-72 border-r border-border bg-surface p-3"
          >
            <div className="mb-4 flex items-center justify-between px-1 py-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-fuchsia-500 text-sm font-bold text-white">
                  N
                </div>
                <span className="font-semibold">Nucleus</span>
              </div>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-secondary/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="space-y-0.5 overflow-y-auto">
              {navItems.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(item.href + "/");
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium",
                      active
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60"
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    {item.label}
                    {item.badge && (
                      <span className="ml-auto rounded-full bg-primary/15 px-1.5 text-[10px] font-semibold text-primary">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
