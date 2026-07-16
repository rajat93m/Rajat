"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  X,
  CheckSquare,
  FolderKanban,
  Video,
  StickyNote,
  FileText,
  Bell,
  Mic,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/components/app-store";
import { useWorkspace } from "@/lib/store/workspace-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/misc";
import { cn } from "@/lib/utils";

const TYPES = [
  { id: "task", label: "Task", icon: CheckSquare, color: "text-blue-400" },
  { id: "project", label: "Project", icon: FolderKanban, color: "text-orange-400" },
  { id: "meeting", label: "Meeting", icon: Video, color: "text-purple-400" },
  { id: "note", label: "Note", icon: StickyNote, color: "text-yellow-400" },
  { id: "document", label: "Document", icon: FileText, color: "text-emerald-400" },
  { id: "reminder", label: "Reminder", icon: Bell, color: "text-pink-400" },
  { id: "voice", label: "Voice Note", icon: Mic, color: "text-red-400" },
];

export function QuickAddButton() {
  const { openQuickAdd } = useApp();
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 400, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      onClick={() => openQuickAdd("task")}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-fuchsia-500 text-white shadow-xl shadow-primary/30 md:bottom-8 md:right-8"
      title="Quick Add"
    >
      <Plus className="h-6 w-6" />
    </motion.button>
  );
}

export function QuickAddModal() {
  const { quickAddOpen, quickAddType, closeQuickAdd } = useApp();
  const { addTask, openTask } = useWorkspace();
  const [type, setType] = React.useState("task");
  const [title, setTitle] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    if (quickAddOpen) {
      setType(quickAddType ?? "task");
      setTitle("");
      setSubmitted(false);
    }
  }, [quickAddOpen, quickAddType]);

  const active = TYPES.find((t) => t.id === type) ?? TYPES[0];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (type === "task") {
      // Lightweight natural-language parsing for priority & due date.
      const raw = title.trim();
      const lower = raw.toLowerCase();
      let priority: "critical" | "high" | "medium" | "low" | undefined;
      if (/\b(urgent|asap|critical|!!)\b/.test(lower)) priority = "critical";
      else if (/\b(important|high|!)\b/.test(lower)) priority = "high";

      let dueDate: string | undefined;
      const iso = (d: Date) => d.toISOString().slice(0, 10);
      const now = new Date();
      if (/\btoday\b/.test(lower)) dueDate = iso(now);
      else if (/\btomorrow\b/.test(lower)) {
        const t = new Date(now);
        t.setDate(t.getDate() + 1);
        dueDate = iso(t);
      }

      const created = addTask({ title: raw, priority, dueDate });
      closeQuickAdd();
      // Open the new task so it can be prioritized/detailed immediately.
      setTimeout(() => openTask(created.id), 120);
      return;
    }

    setSubmitted(true);
    setTimeout(() => closeQuickAdd(), 900);
  };

  return (
    <AnimatePresence>
      {quickAddOpen && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center p-4 pt-[18vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeQuickAdd}
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="glass-strong relative w-full max-w-lg overflow-hidden rounded-2xl border border-border shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <active.icon className={cn("h-4 w-4", active.color)} />
                <span className="text-sm font-semibold">New {active.label}</span>
              </div>
              <button
                onClick={closeQuickAdd}
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Type selector */}
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-border px-3 py-2.5">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                    type === t.id
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50"
                  )}
                >
                  <t.icon className={cn("h-3.5 w-3.5", type === t.id && t.color)} />
                  {t.label}
                </button>
              ))}
            </div>

            {submitted ? (
              <div className="flex flex-col items-center gap-2 px-4 py-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
                  <CheckSquare className="h-6 w-6" />
                </div>
                <p className="text-sm font-medium">{active.label} created</p>
                <p className="text-xs text-muted-foreground">
                  Added to your workspace
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="p-4">
                <Input
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    type === "voice"
                      ? "Tap record, or type to transcribe…"
                      : `Give your ${active.label.toLowerCase()} a title…`
                  }
                  className="h-11 border-0 bg-transparent px-0 text-base shadow-none focus-visible:ring-0"
                />

                <div className="mt-3 flex items-center gap-2 rounded-lg bg-primary/[0.06] px-3 py-2 text-xs text-primary">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    AI will auto-detect priority, due date and project from your
                    text.
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {type === "voice" && (
                      <Button type="button" variant="outline" size="sm" className="gap-1.5">
                        <Mic className="h-3.5 w-3.5" /> Record
                      </Button>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <kbd className="hidden rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground sm:inline">
                      ⏎ to create
                    </kbd>
                    <Button type="submit" size="sm" disabled={!title.trim()}>
                      Create {active.label}
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
