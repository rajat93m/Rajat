"use client";

import * as React from "react";

interface AppState {
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
  quickAddOpen: boolean;
  quickAddType: string | null;
  openQuickAdd: (type?: string) => void;
  closeQuickAdd: () => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (v: boolean) => void;
}

const AppContext = React.createContext<AppState | null>(null);

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [quickAddOpen, setQuickAddOpen] = React.useState(false);
  const [quickAddType, setQuickAddType] = React.useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  const openQuickAdd = React.useCallback((type = "task") => {
    setQuickAddType(type);
    setQuickAddOpen(true);
  }, []);
  const closeQuickAdd = React.useCallback(() => setQuickAddOpen(false), []);
  const toggleSidebar = React.useCallback(
    () => setSidebarCollapsed((c) => !c),
    []
  );

  // Global keyboard shortcuts
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      // Command palette — Cmd/Ctrl+K (works even while typing)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((o) => !o);
        return;
      }
      // Toggle sidebar — Cmd/Ctrl+B
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidebarCollapsed((c) => !c);
        return;
      }

      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

      // Single-key shortcuts
      if (e.key === "/") {
        e.preventDefault();
        setCommandOpen(true);
      } else if (e.key.toLowerCase() === "n") {
        e.preventDefault();
        openQuickAdd("task");
      } else if (e.key.toLowerCase() === "p") {
        e.preventDefault();
        openQuickAdd("project");
      } else if (e.key.toLowerCase() === "m") {
        e.preventDefault();
        openQuickAdd("meeting");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openQuickAdd]);

  const value: AppState = {
    commandOpen,
    setCommandOpen,
    quickAddOpen,
    quickAddType,
    openQuickAdd,
    closeQuickAdd,
    sidebarCollapsed,
    toggleSidebar,
    mobileNavOpen,
    setMobileNavOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
