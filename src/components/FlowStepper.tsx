"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { indianFlavours } from "@/data/resume";

const stageColor: Record<string, string> = {
  Procure: "bg-amber-500",
  Stock: "bg-accent-2",
  Make: "bg-accent",
  Sell: "bg-pink-500",
};

/** Walk the Indian Flavours supply chain one step at a time, or let it play. */
export function FlowStepper() {
  const steps = indianFlavours.flow;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const step = steps[index];

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (index >= steps.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, 1600);
    return () => clearTimeout(t);
  }, [playing, index, steps.length]);

  const play = () => {
    if (index >= steps.length - 1) setIndex(0);
    setPlaying(true);
  };

  const progress = (index / (steps.length - 1)) * 100;

  return (
    <div className="rounded-2xl border border-line bg-card p-5 sm:p-7">
      {/* Track */}
      <div className="relative">
        <div className="absolute left-0 right-0 top-[15px] h-px bg-line-strong" aria-hidden="true" />
        <motion.div
          className="absolute left-0 top-[15px] h-px bg-accent"
          aria-hidden="true"
          animate={{ width: `${progress}%` }}
          transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
        />
        <ol className="relative flex justify-between" aria-label="Supply chain steps">
          {steps.map((s, i) => {
            const done = i <= index;
            return (
              <li key={s.id} className="relative flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setIndex(i);
                  }}
                  aria-current={i === index ? "step" : undefined}
                  aria-label={`${i + 1}. ${s.name}`}
                  className="group flex flex-col items-center"
                >
                  <span
                    className={`grid size-[31px] place-items-center rounded-full border font-mono text-[11px] transition ${
                      i === index
                        ? "scale-110 border-accent bg-accent text-bg"
                        : done
                          ? "border-accent/50 bg-surface text-accent"
                          : "border-line-strong bg-surface text-muted group-hover:border-accent/40"
                    }`}
                  >
                    {i + 1}
                  </span>
                </button>
                {(i === 0 || steps[i - 1].stage !== s.stage) && (
                  <span className="absolute top-10 hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-muted sm:block">
                    {s.stage}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Detail */}
      <div className="mt-6 grid gap-5 border-t border-line pt-6 sm:mt-12 sm:grid-cols-[1fr_auto] sm:items-end">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: reduce ? 0 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : -12 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
          >
            <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
              <span className={`size-1.5 rounded-full ${stageColor[step.stage]}`} />
              {step.stage} · step {index + 1} of {steps.length}
            </p>
            <h4 className="mt-2 text-xl font-semibold tracking-tight">{step.name}</h4>
            <p className="mt-1.5 max-w-xl text-pretty text-muted">{step.body}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIndex((i) => Math.max(0, i - 1));
            }}
            disabled={index === 0}
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg disabled:opacity-40"
            aria-label="Previous step"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => (playing ? setPlaying(false) : play())}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg transition hover:opacity-90"
          >
            {playing ? "Pause" : index >= steps.length - 1 ? "Replay" : "Play the flow"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setIndex((i) => Math.min(steps.length - 1, i + 1));
            }}
            disabled={index === steps.length - 1}
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg disabled:opacity-40"
            aria-label="Next step"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
