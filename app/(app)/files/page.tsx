"use client";

import * as React from "react";
import { Files, Upload, Search, Filter, MoreHorizontal } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Tabs, TabsList, TabsTrigger } from "@/components/ui/misc";
import { files, personById, projectById } from "@/lib/data";
import { cn } from "@/lib/utils";

const typeStyles: Record<string, string> = {
  pdf: "bg-red-500/15 text-red-400",
  image: "bg-emerald-500/15 text-emerald-400",
  sheet: "bg-green-500/15 text-green-400",
  doc: "bg-blue-500/15 text-blue-400",
  video: "bg-purple-500/15 text-purple-400",
  zip: "bg-amber-500/15 text-amber-400",
  figma: "bg-fuchsia-500/15 text-fuchsia-400",
};

export default function FilesPage() {
  const [query, setQuery] = React.useState("");
  const [view, setView] = React.useState("grid");
  const filtered = files.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Files"
        description="Your central repository — filter by project, owner, date or tag."
        icon={Files}
        actions={
          <Button size="sm" className="gap-1.5">
            <Upload className="h-4 w-4" /> Upload
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search files…"
            className="pl-8"
          />
        </div>
        <Button variant="outline" size="sm" className="gap-1.5">
          <Filter className="h-4 w-4" /> Filters
        </Button>
        <div className="ml-auto">
          <Tabs value={view} onValueChange={setView} defaultValue="grid">
            <TabsList>
              <TabsTrigger value="grid">Grid</TabsTrigger>
              <TabsTrigger value="list">List</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((f) => {
            const project = f.projectId ? projectById(f.projectId) : null;
            return (
              <Card key={f.id} className="group cursor-pointer transition-all hover:border-primary/40 hover:shadow-md">
                <CardContent className="p-4">
                  <div className={cn("flex h-16 items-center justify-center rounded-lg text-sm font-bold uppercase", typeStyles[f.type])}>
                    {f.type}
                  </div>
                  <p className="mt-3 truncate text-sm font-medium">{f.name}</p>
                  <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{f.size}</span>
                    <span>v{f.version}</span>
                  </div>
                  {project && (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="h-2 w-2 rounded-full" style={{ background: project.color }} />
                      <span className="truncate">{project.name}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="divide-y divide-border p-0">
            {filtered.map((f) => {
              const project = f.projectId ? projectById(f.projectId) : null;
              return (
                <div key={f.id} className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/30">
                  <span className={cn("flex h-8 w-8 items-center justify-center rounded-md text-[10px] font-bold uppercase", typeStyles[f.type])}>
                    {f.type}
                  </span>
                  <span className="flex-1 truncate text-sm font-medium">{f.name}</span>
                  <span className="hidden text-xs text-muted-foreground sm:inline">{project?.name}</span>
                  <span className="text-xs text-muted-foreground">{personById(f.ownerId).name}</span>
                  <span className="text-xs text-muted-foreground">{f.size}</span>
                  <span className="text-xs text-muted-foreground">v{f.version}</span>
                  <Button variant="ghost" size="icon-sm"><MoreHorizontal className="h-4 w-4" /></Button>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
