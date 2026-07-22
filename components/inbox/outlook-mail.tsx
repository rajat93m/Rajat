"use client";

import * as React from "react";
import { Mail, Loader2, LogOut } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useOutlook, graphGet } from "@/components/integrations/outlook";
import { cn } from "@/lib/utils";

interface MailMessage {
  id: string;
  subject: string;
  from: string;
  preview: string;
  receivedAt: string;
  unread: boolean;
}

export function OutlookMail() {
  const { configured, ready, account, signIn, signOut, getToken } = useOutlook();
  const [messages, setMessages] = React.useState<MailMessage[] | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [signingIn, setSigningIn] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    const token = await getToken();
    if (!token) {
      setLoading(false);
      return;
    }
    const data = await graphGet<{ value: any[] }>(
      token,
      "/me/messages?$top=12&$select=subject,from,bodyPreview,receivedDateTime,isRead&$orderby=receivedDateTime desc"
    );
    setMessages(
      (data?.value ?? []).map((m) => ({
        id: m.id,
        subject: m.subject ?? "(no subject)",
        from: m.from?.emailAddress?.name ?? m.from?.emailAddress?.address ?? "Unknown",
        preview: m.bodyPreview ?? "",
        receivedAt: m.receivedDateTime,
        unread: !m.isRead,
      }))
    );
    setLoading(false);
  }, [getToken]);

  React.useEffect(() => {
    if (account) load();
    else setMessages(null);
  }, [account, load]);

  const handleSignIn = async () => {
    setSigningIn(true);
    try {
      await signIn();
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold">Outlook</span>
            {account && (
              <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Connected
              </span>
            )}
          </div>
          {account && (
            <button
              onClick={signOut}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              title="Disconnect"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {!configured ? (
          <SetupHint />
        ) : !ready ? (
          <Centered>
            <Loader2 className="h-4 w-4 animate-spin" /> Preparing…
          </Centered>
        ) : !account ? (
          <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
            <p className="text-sm text-muted-foreground">
              See your Outlook email right here.
            </p>
            <Button onClick={handleSignIn} disabled={signingIn} className="gap-2">
              {signingIn ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <MicrosoftLogo />
              )}
              Sign in with Microsoft
            </Button>
          </div>
        ) : loading ? (
          <Centered>
            <Loader2 className="h-4 w-4 animate-spin" /> Loading your inbox…
          </Centered>
        ) : messages && messages.length ? (
          <div className="divide-y divide-border">
            {messages.slice(0, 8).map((m) => (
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
                      {new Date(m.receivedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                  <p className="truncate text-sm">{m.subject}</p>
                  <p className="truncate text-xs text-muted-foreground">{m.preview}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Centered>Inbox zero in Outlook. ✨</Centered>
        )}
      </CardContent>
    </Card>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
      {children}
    </div>
  );
}

function SetupHint() {
  return (
    <div className="flex flex-col items-center gap-1 px-4 py-8 text-center">
      <p className="text-sm font-medium">Outlook email — coming soon</p>
      <p className="text-xs text-muted-foreground">
        Connect Microsoft to see your inbox here. Optional — everything else
        works without it.
      </p>
    </div>
  );
}

function MicrosoftLogo() {
  return (
    <svg width="14" height="14" viewBox="0 0 23 23" aria-hidden>
      <path fill="#f35325" d="M1 1h10v10H1z" />
      <path fill="#81bc06" d="M12 1h10v10H12z" />
      <path fill="#05a6f0" d="M1 12h10v10H1z" />
      <path fill="#ffba08" d="M12 12h10v10H12z" />
    </svg>
  );
}
