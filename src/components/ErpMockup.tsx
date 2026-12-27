/**
 * A drawn illustration of an ERP dashboard with a storefront card on top, built from divs.
 * Decorative only: no real product screenshot is used.
 */
export function ErpMockup() {
  const rows = [
    { w: "w-20", status: "bg-accent", s: "w-10" },
    { w: "w-24", status: "bg-amber-500", s: "w-12" },
    { w: "w-16", status: "bg-accent", s: "w-10" },
    { w: "w-28", status: "bg-accent-2", s: "w-14" },
    { w: "w-20", status: "bg-accent", s: "w-10" },
  ];
  const nav = ["Procurement", "Inventory", "Production", "Orders"];

  return (
    <div aria-hidden="true" className="relative select-none">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-amber-500/20 via-transparent to-accent/20 blur-3xl" />
      <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="mx-auto h-4 w-40 rounded bg-line" />
        </div>
        <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr]">
          {/* sidebar */}
          <div className="space-y-1 border-r border-line p-2.5">
            <div className="mb-3 flex items-center gap-1.5 px-1">
              <span className="size-3 rounded bg-accent" />
              <span className="h-1.5 w-10 rounded bg-fg/30" />
            </div>
            {nav.map((n, i) => (
              <div key={n} className={`rounded-md px-2 py-1.5 font-mono text-[9px] ${i === 2 ? "bg-accent/10 text-accent" : "text-muted"}`}>
                {n}
              </div>
            ))}
          </div>
          {/* main */}
          <div className="p-3">
            <div className="grid grid-cols-3 gap-2">
              {[
                ["Batches", "bg-accent"],
                ["Lots", "bg-amber-500"],
                ["SKUs", "bg-accent-2"],
              ].map(([label, c]) => (
                <div key={label} className="rounded-md border border-line p-2">
                  <div className="font-mono text-[8px] uppercase tracking-wider text-muted">{label}</div>
                  <div className="mt-1.5 h-2.5 w-8 rounded bg-fg/30" />
                  <div className="mt-2 h-1 w-full overflow-hidden rounded bg-line">
                    <div className={`h-full w-2/3 rounded ${c}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 overflow-hidden rounded-md border border-line">
              <div className="flex gap-3 border-b border-line bg-line/50 px-2.5 py-1.5">
                <span className="h-1 w-10 rounded bg-line-strong" />
                <span className="h-1 w-8 rounded bg-line-strong" />
                <span className="ml-auto h-1 w-8 rounded bg-line-strong" />
              </div>
              {rows.map((r, i) => (
                <div key={i} className="flex items-center gap-3 border-b border-line px-2.5 py-2 last:border-0">
                  <span className={`h-1.5 rounded bg-line-strong ${r.w}`} />
                  <span className="h-1.5 w-6 rounded bg-line" />
                  <span className={`ml-auto h-3 rounded-full opacity-70 ${r.status} ${r.s}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating storefront product card */}
      <div className="absolute -bottom-7 -left-4 hidden w-36 overflow-hidden rounded-xl border border-line-strong bg-surface shadow-xl sm:block">
        <div className="h-14 bg-gradient-to-br from-amber-500/50 via-orange-500/30 to-accent/30" />
        <div className="p-2.5">
          <div className="h-1.5 w-16 rounded bg-fg/30" />
          <div className="mt-2 flex items-center justify-between">
            <span className="h-2 w-8 rounded bg-accent/60" />
            <span className="rounded-md bg-fg px-1.5 py-0.5 font-mono text-[8px] text-bg">Add</span>
          </div>
        </div>
      </div>
      {/* floating job card */}
      <div className="absolute -right-3 -top-5 hidden rounded-xl border border-line-strong bg-surface px-3 py-2 shadow-xl sm:block">
        <div className="flex items-center gap-2 font-mono text-[10px] text-muted">
          <span className="size-1.5 rounded-full bg-amber-500" /> batch QA passed
        </div>
      </div>
    </div>
  );
}
