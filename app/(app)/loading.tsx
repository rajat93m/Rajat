export default function Loading() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-7 w-48 rounded-lg bg-secondary shimmer" />
          <div className="h-4 w-72 rounded bg-secondary/60 shimmer" />
        </div>
        <div className="h-9 w-28 rounded-lg bg-secondary shimmer" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl border border-border bg-card shimmer" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="h-80 rounded-xl border border-border bg-card shimmer lg:col-span-2" />
        <div className="h-80 rounded-xl border border-border bg-card shimmer" />
      </div>
    </div>
  );
}
