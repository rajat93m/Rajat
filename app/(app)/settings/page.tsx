"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Settings as SettingsIcon, Moon, Sun, Check, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/misc";
import { integrations } from "@/lib/data";
import { cn } from "@/lib/utils";

const ACCENTS = [
  { name: "Indigo", value: "250 85% 68%" },
  { name: "Violet", value: "270 80% 70%" },
  { name: "Blue", value: "215 90% 62%" },
  { name: "Emerald", value: "152 60% 50%" },
  { name: "Orange", value: "25 90% 60%" },
  { name: "Rose", value: "340 80% 65%" },
];

const SHORTCUTS = [
  { keys: "⌘ K", action: "Open command palette" },
  { keys: "/", action: "Search everything" },
  { keys: "N", action: "New task" },
  { keys: "P", action: "New project" },
  { keys: "M", action: "New meeting" },
  { keys: "⌘ B", action: "Toggle sidebar" },
];

const NOTIF_SETTINGS = [
  { label: "Mentions", desc: "When someone @mentions you", on: true },
  { label: "Assigned to me", desc: "New tasks and approvals assigned to you", on: true },
  { label: "Due date reminders", desc: "Before tasks are due", on: true },
  { label: "Project updates", desc: "Status changes on watched projects", on: false },
  { label: "Daily AI brief", desc: "Your morning summary at 8:00 AM", on: true },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [accent, setAccent] = React.useState(ACCENTS[0].value);
  const [notifs, setNotifs] = React.useState(NOTIF_SETTINGS);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const applyAccent = (value: string) => {
    setAccent(value);
    document.documentElement.style.setProperty("--primary", value);
    document.documentElement.style.setProperty("--ring", value);
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Settings" description="Personalize your workspace." icon={SettingsIcon} />

      <Tabs defaultValue="appearance">
        <div className="no-scrollbar overflow-x-auto">
          <TabsList>
            <TabsTrigger value="appearance">Appearance</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="keyboard">Keyboard</TabsTrigger>
            <TabsTrigger value="ai">AI</TabsTrigger>
          </TabsList>
        </div>

        {/* Appearance */}
        <TabsContent value="appearance" className="mt-4 space-y-4">
          <Card>
            <CardHeader className="pb-3"><CardTitle className="text-base">Theme</CardTitle></CardHeader>
            <CardContent className="flex gap-3">
              {(["dark", "light"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={cn(
                    "flex flex-1 flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors",
                    mounted && theme === t ? "border-primary" : "border-border hover:border-primary/40"
                  )}
                >
                  <div className={cn("flex h-16 w-full items-center justify-center rounded-lg", t === "dark" ? "bg-zinc-900" : "bg-zinc-100")}>
                    {t === "dark" ? <Moon className="h-5 w-5 text-zinc-400" /> : <Sun className="h-5 w-5 text-amber-500" />}
                  </div>
                  <span className="text-sm font-medium capitalize">{t}</span>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3"><CardTitle className="text-base">Accent Color</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {ACCENTS.map((a) => (
                <button
                  key={a.value}
                  onClick={() => applyAccent(a.value)}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full ring-2 ring-offset-2 ring-offset-background transition-all",
                    accent === a.value ? "ring-foreground" : "ring-transparent hover:ring-border"
                  )}
                  style={{ background: `hsl(${a.value})` }}
                  title={a.name}
                >
                  {accent === a.value && <Check className="h-4 w-4 text-white" />}
                </button>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-4">
          <Card>
            <CardContent className="divide-y divide-border p-0">
              {notifs.map((n, i) => (
                <div key={n.label} className="flex items-center justify-between px-4 py-3.5">
                  <div>
                    <p className="text-sm font-medium">{n.label}</p>
                    <p className="text-xs text-muted-foreground">{n.desc}</p>
                  </div>
                  <button
                    onClick={() => setNotifs((prev) => prev.map((x, j) => (j === i ? { ...x, on: !x.on } : x)))}
                    className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", n.on ? "bg-primary" : "bg-secondary")}
                  >
                    <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform", n.on ? "translate-x-5" : "translate-x-0.5")} />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations" className="mt-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((intg) => (
              <Card key={intg.name} className="transition-colors hover:border-primary/30">
                <CardContent className="flex items-center gap-3 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-lg">
                    {intg.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{intg.name}</p>
                    <p className="text-xs text-muted-foreground">{intg.category}</p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium",
                      intg.connected ? "bg-success/15 text-success" : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {intg.connected ? "Connected" : "Connect"}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Keyboard */}
        <TabsContent value="keyboard" className="mt-4">
          <Card>
            <CardContent className="divide-y divide-border p-0">
              {SHORTCUTS.map((s) => (
                <div key={s.action} className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm">{s.action}</span>
                  <kbd className="rounded-md border border-border bg-secondary px-2 py-1 text-xs font-medium">{s.keys}</kbd>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI */}
        <TabsContent value="ai" className="mt-4 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-primary" /> AI Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-sm font-medium">Preferred model</p>
                <div className="flex flex-wrap gap-2">
                  {["Claude", "OpenAI", "Gemini"].map((m, i) => (
                    <button
                      key={m}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-sm",
                        i === 0 ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40"
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Daily morning brief</p>
                  <p className="text-xs text-muted-foreground">Generate an AI summary each morning</p>
                </div>
                <span className="rounded-full bg-success/15 px-2 py-0.5 text-[10px] text-success">On</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
