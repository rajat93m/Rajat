"use client";

import * as React from "react";
import { Inbox, Check, BellOff, Clock, AtSign, BadgeCheck, Bot } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/misc";
import { PriorityFlag } from "@/components/shared/status";
import { OutlookMail } from "@/components/inbox/outlook-mail";
import { notifications } from "@/lib/data";
import { cn } from "@/lib/utils";

const groupMeta = {
  mentions: { label: "Mentions", icon: AtSign },
  assigned: { label: "Assigned", icon: Check },
  approvals: { label: "Approvals", icon: BadgeCheck },
  system: { label: "System", icon: Bot },
} as const;

export default function InboxPage() {
  const [items, setItems] = React.useState(notifications);
  const markRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const groups = ["mentions", "assigned", "approvals", "system"] as const;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Inbox"
        description="Smart, grouped, and actionable notifications."
        icon={Inbox}
        actions={
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setItems((p) => p.map((n) => ({ ...n, read: true })))}>
            <Check className="h-4 w-4" /> Mark all read
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              {groups.map((g) => (
                <TabsTrigger key={g} value={g}>
                  {groupMeta[g].label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="all" className="mt-4">
              <NotifList items={items} onRead={markRead} />
            </TabsContent>
            {groups.map((g) => (
              <TabsContent key={g} value={g} className="mt-4">
                <NotifList items={items.filter((n) => n.group === g)} onRead={markRead} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
        <div>
          <OutlookMail />
        </div>
      </div>
    </div>
  );
}

function NotifList({
  items,
  onRead,
}: {
  items: typeof notifications;
  onRead: (id: string) => void;
}) {
  if (!items.length)
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-muted-foreground">
          Inbox zero. Nicely done. 🎯
        </CardContent>
      </Card>
    );
  return (
    <Card>
      <CardContent className="divide-y divide-border p-0">
        {items.map((n) => {
          const Icon = groupMeta[n.group].icon;
          return (
            <div
              key={n.id}
              className={cn(
                "group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-secondary/30",
                !n.read && "bg-primary/[0.03]"
              )}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                  <p className="truncate text-sm font-medium">{n.title}</p>
                  <PriorityFlag priority={n.priority} showLabel={false} />
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{n.body}</p>
              </div>
              <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <Button variant="ghost" size="icon-sm" title="Snooze"><Clock className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon-sm" title="Mute"><BellOff className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon-sm" title="Mark read" onClick={() => onRead(n.id)}>
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
