"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { skilldeckLayers, skilldeckModules, type Layer } from "@/data/resume";

const layerIcons: Record<Layer, React.ReactNode> = {
  ui: <path d="M3 5h18v12H3zM8 21h8M12 17v4" />,
  api: <path d="M8 6l-5 6 5 6M16 6l5 6-5 6M14 4l-4 16" />,
  data: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="2.5" />
      <path d="M4 5.5v13c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5" />
    </>
  ),
};

/**
 * Pick a Skilldeck module and watch a request travel down the stack.
 * Each layer lights up only if I built that layer for the module.
 */
export function SkilldeckExplorer() {
  const [activeId, setActiveId] = useState(skilldeckModules[0].id);
  const [run, setRun] = useState(0);
  const reduce = useReducedMotion();
  const mod = skilldeckModules.find((m) => m.id === activeId)!;
  const touched = skilldeckLayers.filter((l) => mod.work[l.id]).length;

  const select = (id: string) => {
    setActiveId(id);
    setRun((r) => r + 1);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr] [&>*]:min-w-0">
      {/* Module picker */}
      <div role="tablist" aria-label="Skilldeck modules" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {skilldeckModules.map((m) => {
          const active = m.id === activeId;
          return (
            <button
              key={m.id}
              role="tab"
              aria-selected={active}
              aria-controls="skilldeck-stack"
              onClick={() => select(m.id)}
              className={`relative shrink-0 rounded-xl border px-4 py-3.5 text-left transition lg:w-full ${
                active ? "border-accent/40 bg-accent/[0.07]" : "border-line bg-card hover:border-line-strong"
              }`}
            >
              <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">{m.area}</span>
              <span className={`mt-1 block text-sm font-medium ${active ? "text-fg" : "text-muted"}`}>{m.name}</span>
              {active && (
                <motion.span layoutId="module-indicator" className="absolute inset-y-3 left-0 hidden w-0.5 rounded-full bg-accent lg:block" />
              )}
            </button>
          );
        })}
        <button
          onClick={() => setRun((r) => r + 1)}
          className="hidden items-center justify-center gap-2 rounded-xl border border-dashed border-line px-4 py-3 font-mono text-xs text-muted transition hover:border-accent/40 hover:text-accent lg:flex"
        >
          ↻ Replay request
        </button>
      </div>

      {/* Stack diagram */}
      <div id="skilldeck-stack" role="tabpanel" className="rounded-2xl border border-line bg-card p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <AnimatePresence mode="wait">
            <motion.p
              key={mod.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="text-pretty text-muted"
            >
              <span className="font-medium text-fg">{mod.name}.</span> {mod.summary}
            </motion.p>
          </AnimatePresence>
          <span className="font-mono text-xs text-muted">
            built {touched}/{skilldeckLayers.length} layers
          </span>
        </div>

        <div className="relative">
          {/* the wire the request travels along */}
          <div className="absolute bottom-8 left-[27px] top-8 w-px bg-line-strong" aria-hidden="true" />
          {!reduce && (
            <motion.span
              key={`dot-${run}-${mod.id}`}
              aria-hidden="true"
              className="absolute left-[23px] z-10 size-[9px] rounded-full bg-accent shadow-[0_0_16px_4px_var(--glow)]"
              initial={{ top: "2rem", opacity: 0 }}
              animate={{ top: ["2rem", "calc(100% - 2.5rem)"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
          )}

          <ol className="space-y-3">
            {skilldeckLayers.map((layer, i) => {
              const work = mod.work[layer.id];
              return (
                <motion.li
                  key={`${mod.id}-${layer.id}`}
                  initial={reduce ? false : { opacity: 0.35 }}
                  animate={{ opacity: work ? 1 : 0.45 }}
                  transition={{ delay: reduce ? 0 : 0.15 + i * 0.4, duration: 0.35 }}
                  className={`relative flex gap-4 rounded-xl border p-4 transition-colors ${
                    work ? "border-accent/30 bg-accent/[0.05]" : "border-dashed border-line"
                  }`}
                >
                  <span
                    className={`relative z-[1] grid size-10 shrink-0 place-items-center rounded-lg border ${
                      work ? "border-accent/40 bg-surface text-accent" : "border-line bg-surface text-muted"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {layerIcons[layer.id]}
                    </svg>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="font-medium">{layer.name}</p>
                      <p className="font-mono text-[11px] text-muted">{layer.tech.join(" · ")}</p>
                    </div>
                    <p className={`mt-1 text-sm ${work ? "text-fg/80" : "text-muted"}`}>
                      {work ?? "Not my part of this module."}
                    </p>
                  </div>
                  {work && (
                    <span className="hidden self-center rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10px] text-accent sm:block">
                      built
                    </span>
                  )}
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
