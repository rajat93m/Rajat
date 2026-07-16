"use client";

import * as React from "react";
import {
  FileText,
  Plus,
  Star,
  Sparkles,
  Table2,
  Image as ImageIcon,
  Code2,
  Quote,
  Clock,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { docs, personById } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/app-store";

export default function DocumentsPage() {
  const { openQuickAdd } = useApp();
  const [selected, setSelected] = React.useState(docs[0]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Documents"
        description="A powerful, block-based editor — like Notion, woven with AI."
        icon={FileText}
        actions={
          <Button size="sm" className="gap-1.5" onClick={() => openQuickAdd("document")}>
            <Plus className="h-4 w-4" /> New Doc
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Doc list */}
        <div className="space-y-1.5">
          {docs.map((d) => {
            const active = selected.id === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelected(d)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-lg p-2.5 text-left transition-colors",
                  active ? "bg-secondary" : "hover:bg-secondary/50"
                )}
              >
                <span className="text-xl">{d.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-medium">{d.title}</p>
                    {d.favorite && <Star className="h-3 w-3 fill-amber-400 text-amber-400" />}
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{d.excerpt}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Editor preview */}
        <div className="lg:col-span-2">
          <Card className="min-h-[560px]">
            <CardContent className="p-8">
              {/* Toolbar */}
              <div className="mb-6 flex items-center gap-1 border-b border-border pb-3 text-muted-foreground">
                {[Table2, ImageIcon, Code2, Quote].map((Icon, i) => (
                  <button key={i} className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-secondary hover:text-foreground">
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
                <div className="flex-1" />
                <Button variant="outline" size="sm" className="gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> AI Write
                </Button>
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Avatar name={personById(selected.ownerId).name} size="xs" />
                  {personById(selected.ownerId).name}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Updated{" "}
                  {new Date(selected.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </span>
              </div>

              <h1 className="mt-4 flex items-center gap-3 text-3xl font-bold tracking-tight">
                <span>{selected.icon}</span>
                {selected.title}
              </h1>

              {/* Simulated rich content */}
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>{selected.excerpt}</p>

                <div className="flex gap-3 rounded-lg border border-primary/20 bg-primary/[0.04] p-4">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">AI-generated summary</p>
                    <p className="mt-1 text-sm">
                      This document outlines the key decisions, owners, and next steps.
                      Ask AI to expand any section, draft an executive summary, or turn
                      highlighted text into tasks.
                    </p>
                  </div>
                </div>

                <h2 className="pt-2 text-lg font-semibold text-foreground">Overview</h2>
                <p>
                  Nucleus documents support rich text, tables, images, videos, callouts,
                  code blocks, embeds, mentions, and version history. Type{" "}
                  <kbd className="rounded border border-border bg-secondary px-1.5 text-xs">/</kbd>{" "}
                  to insert any block.
                </p>

                <div className="overflow-hidden rounded-lg border border-border">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/50 text-foreground">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">Item</th>
                        <th className="px-3 py-2 text-left font-medium">Owner</th>
                        <th className="px-3 py-2 text-left font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="text-foreground">
                      <tr className="border-t border-border">
                        <td className="px-3 py-2">Commercial terms</td>
                        <td className="px-3 py-2">Marcus Reed</td>
                        <td className="px-3 py-2"><span className="text-success">Agreed</span></td>
                      </tr>
                      <tr className="border-t border-border">
                        <td className="px-3 py-2">Legal review</td>
                        <td className="px-3 py-2">External counsel</td>
                        <td className="px-3 py-2"><span className="text-amber-400">In progress</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="border-l-2 border-primary/40 pl-4 italic">
                  “The best time to close is when both sides feel they’ve won.”
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
