"use client";

import * as React from "react";
import { Calendar, ChevronLeft, ChevronRight, Plus, Video, CheckSquare, Flag } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/misc";
import { meetings, projectById } from "@/lib/data";
import { useWorkspace } from "@/lib/store/workspace-store";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/app-store";
import { useOutlook, graphGet } from "@/components/integrations/outlook";
import type { Task } from "@/lib/types";

// July 2026: July 1 is a Wednesday.
const YEAR = 2026;
const MONTH = 6; // July (0-indexed)
const DAYS_IN_MONTH = 31;
const FIRST_WEEKDAY = new Date(YEAR, MONTH, 1).getDay(); // 3 = Wed
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TODAY = 16;

interface DayEvent {
  type: "meeting" | "task" | "deadline";
  title: string;
  color?: string;
}

function eventsForDay(day: number, tasks: Task[]): DayEvent[] {
  const iso = `2026-07-${String(day).padStart(2, "0")}`;
  const evs: DayEvent[] = [];
  meetings
    .filter((m) => m.start.startsWith(iso))
    .forEach((m) => {
      const p = m.projectId ? projectById(m.projectId) : null;
      evs.push({ type: "meeting", title: m.title, color: p?.color });
    });
  tasks
    .filter((t) => t.dueDate === iso)
    .forEach((t) => {
      const p = t.projectId ? projectById(t.projectId) : null;
      evs.push({ type: "task", title: t.title, color: p?.color });
    });
  return evs;
}

interface LiveEvent {
  id: string;
  title: string;
  start: string;
  location: string;
}

export default function CalendarPage() {
  const { openQuickAdd } = useApp();
  const { tasks } = useWorkspace();
  const { configured, account, signIn, getToken } = useOutlook();
  const [events, setEvents] = React.useState<LiveEvent[]>([]);

  React.useEffect(() => {
    if (!account) {
      setEvents([]);
      return;
    }
    let cancelled = false;
    (async () => {
      const token = await getToken();
      if (!token) return;
      const data = await graphGet<{ value: any[] }>(
        token,
        "/me/events?$top=10&$select=subject,start,end,location&$orderby=start/dateTime"
      );
      if (cancelled) return;
      setEvents(
        (data?.value ?? []).map((e) => ({
          id: e.id,
          title: e.subject ?? "(no title)",
          start: e.start?.dateTime ?? "",
          location: e.location?.displayName ?? "",
        }))
      );
    })();
    return () => {
      cancelled = true;
    };
  }, [account, getToken]);

  const outlook = { connected: Boolean(account), events };
  const cells: (number | null)[] = [];
  for (let i = 0; i < FIRST_WEEKDAY; i++) cells.push(null);
  for (let d = 1; d <= DAYS_IN_MONTH; d++) cells.push(d);

  const upcoming = [...meetings]
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, 5);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Calendar"
        description="Tasks, meetings and deadlines — synced with Google & Outlook."
        icon={Calendar}
        actions={
          <div className="flex items-center gap-2">
            <Tabs defaultValue="month">
              <TabsList>
                <TabsTrigger value="day">Day</TabsTrigger>
                <TabsTrigger value="week">Week</TabsTrigger>
                <TabsTrigger value="month">Month</TabsTrigger>
                <TabsTrigger value="agenda">Agenda</TabsTrigger>
              </TabsList>
            </Tabs>
            <Button size="sm" className="gap-1.5" onClick={() => openQuickAdd("meeting")}>
              <Plus className="h-4 w-4" /> Event
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
        <Card className="xl:col-span-3">
          <CardContent className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-semibold">July 2026</h3>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon-sm"><ChevronLeft className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm">Today</Button>
                <Button variant="ghost" size="icon-sm"><ChevronRight className="h-4 w-4" /></Button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {WEEKDAYS.map((w) => (
                <div key={w} className="bg-surface py-2 text-center text-xs font-medium text-muted-foreground">
                  {w}
                </div>
              ))}
              {cells.map((day, i) => {
                const evs = day ? eventsForDay(day, tasks) : [];
                const isToday = day === TODAY;
                return (
                  <div
                    key={i}
                    className={cn(
                      "min-h-[92px] bg-card p-1.5",
                      !day && "bg-surface/40",
                      isToday && "bg-primary/[0.06]"
                    )}
                  >
                    {day && (
                      <>
                        <span
                          className={cn(
                            "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs",
                            isToday ? "bg-primary font-semibold text-primary-foreground" : "text-muted-foreground"
                          )}
                        >
                          {day}
                        </span>
                        <div className="mt-1 space-y-1">
                          {evs.slice(0, 2).map((e, j) => (
                            <div
                              key={j}
                              className="flex items-center gap-1 truncate rounded px-1 py-0.5 text-[10px]"
                              style={{
                                background: `${e.color ?? "hsl(var(--primary))"}22`,
                                color: e.color ?? "hsl(var(--primary))",
                              }}
                            >
                              {e.type === "meeting" ? (
                                <Video className="h-2.5 w-2.5 shrink-0" />
                              ) : (
                                <CheckSquare className="h-2.5 w-2.5 shrink-0" />
                              )}
                              <span className="truncate">{e.title}</span>
                            </div>
                          ))}
                          {evs.length > 2 && (
                            <span className="px-1 text-[10px] text-muted-foreground">
                              +{evs.length - 2} more
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Agenda rail */}
        <Card>
          <CardContent className="p-4">
            <h3 className="mb-3 font-semibold">Upcoming</h3>

            {outlook.connected && outlook.events.length > 0 && (
              <div className="mb-4 space-y-2 rounded-lg border border-primary/20 bg-primary/[0.04] p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" /> From Outlook · live
                </p>
                {outlook.events.slice(0, 4).map((e) => (
                  <div key={e.id} className="text-sm">
                    <p className="truncate font-medium">{e.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {e.start
                        ? new Date(e.start).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "numeric",
                            minute: "2-digit",
                          })
                        : ""}{" "}
                      {e.location && `· ${e.location}`}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-3">
              {upcoming.map((m) => (
                <div key={m.id} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-secondary">
                    <span className="text-[10px] uppercase text-muted-foreground">
                      {new Date(m.start).toLocaleDateString("en-US", { month: "short" })}
                    </span>
                    <span className="text-sm font-semibold leading-none">
                      {m.start.slice(8, 10)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{m.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {m.start.slice(11, 16)} · {m.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-border p-3">
              <p className="text-xs font-medium">Connected calendars</p>
              <div className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/40" /> Google Calendar
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      outlook.connected ? "bg-success" : "bg-muted-foreground/40"
                    )}
                  />
                  Outlook {outlook.connected ? "· connected" : "· not connected"}
                </div>
              </div>
              {configured && !account && (
                <Button size="sm" variant="outline" className="mt-3 w-full" onClick={() => signIn()}>
                  Sign in with Microsoft
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
