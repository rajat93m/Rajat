"use client";

import * as React from "react";
import {
  Video,
  Plus,
  Sparkles,
  FileText,
  CheckSquare,
  Users,
  Play,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarStack } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/misc";
import { meetings, personById, projectById } from "@/lib/data";
import { useApp } from "@/components/app-store";

export default function MeetingsPage() {
  const { openQuickAdd } = useApp();
  const [selected, setSelected] = React.useState(meetings[0]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Meetings"
        description="Agendas, notes, transcripts and AI action items in one place."
        icon={Video}
        actions={
          <Button size="sm" className="gap-1.5" onClick={() => openQuickAdd("meeting")}>
            <Plus className="h-4 w-4" /> New Meeting
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* List */}
        <div className="space-y-2.5">
          {meetings.map((m) => {
            const project = m.projectId ? projectById(m.projectId) : null;
            const active = selected.id === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSelected(m)}
                className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? "border-primary/50 bg-primary/[0.05]"
                    : "border-border hover:border-primary/30 hover:bg-secondary/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    {new Date(m.start).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    {" · "}
                    {m.start.slice(11, 16)}
                  </span>
                  {m.aiSummary && <Sparkles className="h-3.5 w-3.5 text-primary" />}
                </div>
                <p className="mt-1 font-medium">{m.title}</p>
                <div className="mt-2 flex items-center justify-between">
                  {project ? (
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="h-2 w-2 rounded-full" style={{ background: project.color }} />
                      {project.name}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">{m.location}</span>
                  )}
                  <AvatarStack names={m.attendeeIds.map((id) => personById(id).name)} size="xs" max={3} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{selected.title}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {new Date(selected.start).toLocaleDateString("en-US", {
                      weekday: "long", month: "long", day: "numeric",
                    })}{" "}
                    · {selected.start.slice(11, 16)}–{selected.end.slice(11, 16)} · {selected.location}
                  </p>
                </div>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Play className="h-3.5 w-3.5" /> Join
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* Attendees */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Users className="h-3.5 w-3.5" /> Attendees
                </p>
                <div className="flex flex-wrap gap-2">
                  {selected.attendeeIds.map((id) => {
                    const p = personById(id);
                    return (
                      <span key={id} className="flex items-center gap-1.5 rounded-full bg-secondary px-2 py-1 text-xs">
                        <Avatar name={p.name} size="xs" /> {p.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* AI summary */}
              {selected.aiSummary && (
                <div className="rounded-lg border border-primary/20 bg-primary/[0.04] p-3">
                  <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Sparkles className="h-3.5 w-3.5" /> AI Summary
                  </p>
                  <p className="text-sm text-muted-foreground">{selected.aiSummary}</p>
                </div>
              )}

              {/* Agenda */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <FileText className="h-3.5 w-3.5" /> Agenda
                </p>
                <ul className="space-y-1.5">
                  {selected.agenda.map((a, i) => (
                    <li key={a} className="flex items-start gap-2 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-[11px] text-muted-foreground">
                        {i + 1}
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action items */}
              {selected.actionItems && (
                <>
                  <Separator />
                  <div>
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      <CheckSquare className="h-3.5 w-3.5" /> Action Items
                      <span className="rounded-full bg-primary/15 px-1.5 text-[10px] text-primary">
                        auto-created
                      </span>
                    </p>
                    <div className="space-y-2">
                      {selected.actionItems.map((a) => (
                        <div key={a.title} className="flex items-center gap-2.5 rounded-lg border border-border px-3 py-2 text-sm">
                          <CheckSquare className="h-4 w-4 text-muted-foreground" />
                          <span className="flex-1">{a.title}</span>
                          <Avatar name={personById(a.ownerId).name} size="xs" />
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {selected.decisions && selected.decisions.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Decisions
                  </p>
                  {selected.decisions.map((d) => (
                    <p key={d} className="text-sm text-muted-foreground">• {d}</p>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
