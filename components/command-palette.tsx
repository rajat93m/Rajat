"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  FolderKanban,
  Video,
  FileText,
  Sparkles,
  Workflow,
  BarChart3,
  Search,
  CornerDownLeft,
  ArrowRight,
} from "lucide-react";
import { useApp } from "@/components/app-store";
import { useWorkspace } from "@/lib/store/workspace-store";
import { navItems } from "@/lib/nav";
import { projects, docs, people, companies } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CommandPalette() {
  const { commandOpen, setCommandOpen, openQuickAdd } = useApp();
  const { tasks, openTask } = useWorkspace();
  const router = useRouter();

  const go = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };
  const goTask = (id: string) => {
    setCommandOpen(false);
    openTask(id);
  };
  const run = (fn: () => void) => {
    setCommandOpen(false);
    fn();
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[12vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setCommandOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="glass-strong relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border shadow-2xl"
          >
            <Command
              loop
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground/70"
            >
              <div className="flex items-center gap-2.5 border-b border-border px-4">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                <Command.Input
                  autoFocus
                  placeholder="Search or type a command…"
                  className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
                  ESC
                </kbd>
              </div>

              <Command.List className="max-h-[400px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                  No results found.
                </Command.Empty>

                <Command.Group heading="Actions">
                  <Item onSelect={() => run(() => openQuickAdd("task"))} icon={Plus}>
                    Create Task
                    <Shortcut keys={["N"]} />
                  </Item>
                  <Item onSelect={() => run(() => openQuickAdd("project"))} icon={FolderKanban}>
                    Create Project
                    <Shortcut keys={["P"]} />
                  </Item>
                  <Item onSelect={() => run(() => openQuickAdd("meeting"))} icon={Video}>
                    Create Meeting
                    <Shortcut keys={["M"]} />
                  </Item>
                  <Item onSelect={() => run(() => openQuickAdd("document"))} icon={FileText}>
                    Create Document
                  </Item>
                  <Item onSelect={() => go("/ai")} icon={Sparkles}>
                    Ask AI Assistant
                  </Item>
                  <Item onSelect={() => go("/automation")} icon={Workflow}>
                    Run Automation
                  </Item>
                  <Item onSelect={() => go("/reports")} icon={BarChart3}>
                    Generate Report
                  </Item>
                </Command.Group>

                <Command.Group heading="Go to">
                  {navItems.map((item) => (
                    <Item key={item.href} onSelect={() => go(item.href)} icon={item.icon}>
                      {item.label}
                      <span className="ml-auto text-muted-foreground">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Projects">
                  {projects.map((p) => (
                    <Item key={p.id} onSelect={() => go(`/projects/${p.id}`)}>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: p.color }}
                      />
                      {p.name}
                      <span className="ml-auto text-xs text-muted-foreground">
                        {p.key}
                      </span>
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Tasks">
                  {tasks.slice(0, 8).map((t) => (
                    <Item key={t.id} onSelect={() => goTask(t.id)}>
                      <span className="text-muted-foreground">☑</span>
                      <span className="truncate">{t.title}</span>
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Documents">
                  {docs.slice(0, 4).map((d) => (
                    <Item key={d.id} onSelect={() => go("/documents")}>
                      <span>{d.icon}</span>
                      <span className="truncate">{d.title}</span>
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="People & CRM">
                  {people.slice(0, 4).map((p) => (
                    <Item key={p.id} onSelect={() => go("/people")}>
                      <span className="truncate">{p.name}</span>
                      <span className="ml-auto text-xs text-muted-foreground">
                        {p.role}
                      </span>
                    </Item>
                  ))}
                  {companies.slice(0, 3).map((c) => (
                    <Item key={c.id} onSelect={() => go("/crm")}>
                      <span className="truncate">{c.name}</span>
                      <span className="ml-auto text-xs capitalize text-muted-foreground">
                        {c.type}
                      </span>
                    </Item>
                  ))}
                </Command.Group>
              </Command.List>

              <div className="flex items-center gap-4 border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" /> to select
                </span>
                <span>↑↓ to navigate</span>
                <span className="ml-auto flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-primary" /> AI-powered search
                </span>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Item({
  children,
  onSelect,
  icon: Icon,
}: {
  children: React.ReactNode;
  onSelect: () => void;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground",
        "data-[selected=true]:bg-secondary aria-selected:bg-secondary"
      )}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />}
      {children}
    </Command.Item>
  );
}

function Shortcut({ keys }: { keys: string[] }) {
  return (
    <span className="ml-auto flex gap-1">
      {keys.map((k) => (
        <kbd
          key={k}
          className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground"
        >
          {k}
        </kbd>
      ))}
    </span>
  );
}
