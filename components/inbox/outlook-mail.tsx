"use client";

import * as React from "react";
import { Mail, Loader2, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MailMessage {
  id: string;
  subject: string;
  from: string;
  preview: string;
  receivedAt: string;
  unread: boolean;
  importance: "low" | "normal" | "high";
}

export function OutlookMail() {
  const [state, setState] = React.useState<{
    loading: boolean;
    connected: boolean;
    messages: MailMessage[];
  }>({ loading: true, connected: false, messages: [] });

  React.useEffect(() => {
    fetch("/api/outlook/messages")
      .then((r) => r.json())
      .then((d) =>
        setState({ loading: false, connected: d.connected, messages: d.messages ?? [] })
      )
      .catch(() => setState({ loading: false, connected: false, messages: [] }));
  }, []);

  return (
    <Card>
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold">Outlook</span>
            {state.connected ? (
              <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Live
              </span>
            ) : (
              !state.loading && (
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                  Not connected
                </span>
              )
            )}
          </div>
        </div>

        {state.loading ? (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Checking Outlook…
          </div>
        ) : !state.connected ? (
          <div className="px-4 py-6 text-sm text-muted-foreground">
            <p>
              Connect Microsoft 365 to see your Outlook email here. Set{" "}
              <code className="rounded bg-secondary px-1 text-xs">MS_CLIENT_ID</code>,{" "}
              <code className="rounded bg-secondary px-1 text-xs">MS_CLIENT_SECRET</code>,{" "}
              <code className="rounded bg-secondary px-1 text-xs">MS_TENANT_ID</code> and{" "}
              <code className="rounded bg-secondary px-1 text-xs">MS_USER_EMAIL</code>.
            </p>
          </div>
        ) : state.messages.length === 0 ? (
          <div className="px-4 py-6 text-center text-sm text-muted-foreground">
            Inbox zero in Outlook. ✨
          </div>
        ) : (
          <div className="divide-y divide-border">
            {state.messages.slice(0, 8).map((m) => (
              <div
                key={m.id}
                className={cn(
                  "flex items-start gap-3 px-4 py-3 hover:bg-secondary/30",
                  m.unread && "bg-primary/[0.03]"
                )}
              >
                <div className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", m.unread ? "bg-primary" : "bg-transparent")} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className={cn("truncate text-sm", m.unread ? "font-semibold" : "font-medium")}>
                      {m.from}
                    </p>
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      {new Date(m.receivedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="truncate text-sm">{m.subject}</p>
                  <p className="truncate text-xs text-muted-foreground">{m.preview}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
