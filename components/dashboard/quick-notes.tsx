"use client";

import * as React from "react";
import { StickyNote, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useWorkspace } from "@/lib/store/workspace-store";

export function QuickNotes() {
  const { notes, addNote, updateNote, deleteNote } = useWorkspace();
  const [draft, setDraft] = React.useState("");

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addNote(draft.trim());
    setDraft("");
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <StickyNote className="h-4 w-4 text-amber-400" /> Quick Notes
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        <form onSubmit={add} className="flex items-center gap-2 rounded-lg border border-border bg-background/50 px-2.5">
          <Plus className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Jot something down…"
            className="h-9 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </form>

        {notes.length === 0 ? (
          <p className="py-4 text-center text-xs text-muted-foreground">
            Your notes live here — quick thoughts you can refer back to any time.
          </p>
        ) : (
          <div className="space-y-2">
            {notes.map((n) => (
              <div
                key={n.id}
                className="group flex items-start gap-2 rounded-lg border border-border bg-secondary/20 p-2.5"
              >
                <textarea
                  value={n.text}
                  onChange={(e) => updateNote(n.id, e.target.value)}
                  rows={Math.min(6, Math.max(1, Math.ceil(n.text.length / 44)))}
                  className="flex-1 resize-none bg-transparent text-sm outline-none"
                />
                <button
                  onClick={() => deleteNote(n.id)}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                  title="Delete note"
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                </button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
