/**
 * A drawn illustration of an LMS screen (course outline + quiz), built from divs.
 * It is decorative only: no real product screenshot is used.
 */
export function LmsMockup() {
  const lessons = [
    { w: "w-28", done: true },
    { w: "w-36", done: true },
    { w: "w-24", active: true },
    { w: "w-32" },
  ];
  const options = ["w-24", "w-32", "w-20", "w-28"];

  return (
    <div aria-hidden="true" className="relative select-none">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-2/25 via-transparent to-accent/20 blur-3xl" />
      <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-2xl">
        {/* window bar */}
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="mx-auto h-4 w-40 rounded bg-line" />
        </div>
        <div className="grid grid-cols-[110px_1fr] sm:grid-cols-[140px_1fr]">
          {/* sidebar: course outline */}
          <div className="space-y-2 border-r border-line p-3">
            <div className="mb-3 h-2.5 w-16 rounded bg-fg/30" />
            {lessons.map((l, i) => (
              <div key={i} className={`flex items-center gap-2 rounded-md px-1.5 py-1.5 ${l.active ? "bg-accent/10" : ""}`}>
                <span className={`size-3 shrink-0 rounded-full border ${l.done ? "border-accent bg-accent" : l.active ? "border-accent" : "border-line-strong"}`} />
                <span className={`h-1.5 rounded ${l.active ? "bg-accent/60" : "bg-line-strong"} ${l.w} max-w-full`} />
              </div>
            ))}
            <div className="pt-3">
              <div className="h-1 w-full overflow-hidden rounded bg-line">
                <div className="h-full w-1/2 rounded bg-accent" />
              </div>
              <div className="mt-1.5 h-1.5 w-10 rounded bg-line-strong" />
            </div>
          </div>
          {/* main: quiz */}
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="h-2 w-20 rounded bg-accent/50" />
              <div className="rounded-full border border-line px-2 py-0.5 font-mono text-[9px] text-muted">3 / 10</div>
            </div>
            <div className="mt-3 h-3 w-4/5 rounded bg-fg/25" />
            <div className="mt-1.5 h-3 w-3/5 rounded bg-fg/25" />
            <div className="mt-4 space-y-2">
              {options.map((w, i) => (
                <div key={i} className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 ${i === 1 ? "border-accent/50 bg-accent/10" : "border-line"}`}>
                  <span className={`grid size-3.5 place-items-center rounded-full border ${i === 1 ? "border-accent" : "border-line-strong"}`}>
                    {i === 1 && <span className="size-1.5 rounded-full bg-accent" />}
                  </span>
                  <span className={`h-1.5 rounded ${i === 1 ? "bg-accent/60" : "bg-line-strong"} ${w}`} />
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <div className="h-6 w-16 rounded-md bg-fg" />
            </div>
          </div>
        </div>
      </div>

      {/* floating analytics card */}
      <div className="absolute -bottom-6 -left-4 hidden w-40 rounded-xl border border-line-strong bg-surface p-3 shadow-xl sm:block">
        <div className="h-1.5 w-12 rounded bg-line-strong" />
        <div className="mt-1.5 text-lg font-semibold tracking-tight">Dashboards</div>
        <div className="mt-2 flex h-10 items-end gap-1">
          {[40, 65, 45, 80, 60, 95, 75].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-accent-2/70" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
