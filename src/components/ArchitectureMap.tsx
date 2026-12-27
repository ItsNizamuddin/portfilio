import { indianFlavours } from "@/data/resume";

/** Clients → API channels → data stores, as three columns. */
export function ArchitectureMap() {
  const { clients, channels, stores } = indianFlavours.architecture;

  return (
    <div className="relative rounded-2xl border border-line bg-card p-5 sm:p-7">
      <div className="grid gap-8 md:grid-cols-[1fr_auto_1.2fr_auto_1.4fr] md:items-center md:gap-4">
        <Column label="Clients">
          {clients.map((c) => (
            <div key={c} className="rounded-lg border border-line bg-surface px-3 py-2.5 text-sm">
              {c}
            </div>
          ))}
        </Column>

        <Connector />

        <Column label="Express API">
          {channels.map((c) => (
            <div key={c.name} className="rounded-lg border border-accent/30 bg-accent/[0.06] px-3 py-2.5">
              <p className="text-sm font-medium">{c.name}</p>
              <p className="mt-0.5 font-mono text-[10px] text-muted">{c.note}</p>
            </div>
          ))}
          <div className="rounded-lg border border-dashed border-line px-3 py-2.5">
            <p className="text-sm font-medium">Workers & scheduler</p>
            <p className="mt-0.5 font-mono text-[10px] text-muted">BullMQ queues, cron with Redis locks</p>
          </div>
        </Column>

        <Connector />

        <Column label="Data">
          {stores.map((s) => (
            <div key={s.name} className="flex items-start gap-3 rounded-lg border border-line bg-surface px-3 py-2.5">
              <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0 text-accent-2" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <ellipse cx="12" cy="5.5" rx="8" ry="2.5" />
                <path d="M4 5.5v13c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5" />
              </svg>
              <div>
                <p className="text-sm font-medium">{s.name}</p>
                <p className="mt-0.5 text-xs text-muted">{s.owns}</p>
              </div>
            </div>
          ))}
        </Column>
      </div>
    </div>
  );
}

function Column({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted">{label}</p>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function Connector() {
  return (
    <div aria-hidden="true" className="flex justify-center text-muted md:flex-col">
      <svg viewBox="0 0 24 24" className="size-5 rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </div>
  );
}
