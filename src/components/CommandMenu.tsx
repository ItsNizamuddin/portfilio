"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { profile, projects } from "@/data/resume";
import { toggleTheme } from "./theme";

const OPEN_EVENT = "open-command-menu";

export function openCommandMenu() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Command = {
  id: string;
  group: "Go to" | "Actions" | "Elsewhere";
  label: string;
  hint?: string;
  keywords?: string;
  run: () => void | Promise<void>;
  /** Keep the menu open after running, to show feedback. */
  stayOpen?: boolean;
};

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const openRef = useRef(false);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => router.push(href);
    const external = (href: string) => () => {
      window.open(href, "_blank", "noopener,noreferrer");
    };
    const list: Command[] = [
      { id: "home", group: "Go to", label: "Home", run: go("/") },
      { id: "about", group: "Go to", label: "About", run: go("/#about") },
      { id: "work", group: "Go to", label: "Featured work", run: go("/#work") },
      { id: "indian-flavours", group: "Go to", label: "Indian Flavours case study", keywords: "work erp commerce storefront", run: go("/work/indian-flavours") },
      { id: "skilldeck", group: "Go to", label: "Skilldeck case study", keywords: "work lms saas", run: go("/work/skilldeck") },
      { id: "projects", group: "Go to", label: "Projects", run: go("/#projects") },
      ...projects.map<Command>((p) => ({
        id: `p-${p.slug}`,
        group: "Go to",
        label: p.name,
        hint: p.kind,
        keywords: p.tech.join(" "),
        run: go(`/#project-${p.slug}`),
      })),
      { id: "stack", group: "Go to", label: "Stack", keywords: "skills tech", run: go("/#stack") },
      { id: "experience", group: "Go to", label: "Experience", keywords: "jobs education", run: go("/#experience") },
      { id: "contact", group: "Go to", label: "Contact", run: go("/#contact") },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        stayOpen: true,
        run: async () => {
          await navigator.clipboard.writeText(profile.email);
          setNotice("Email copied to clipboard");
        },
      },
      { id: "email", group: "Actions", label: "Send an email", run: () => void (window.location.href = `mailto:${profile.email}`) },
      { id: "theme", group: "Actions", label: "Toggle light / dark theme", keywords: "mode", stayOpen: true, run: toggleTheme },
      ...(profile.resume
        ? [{ id: "resume", group: "Actions" as const, label: "Download résumé", keywords: "cv pdf", run: external(profile.resume) }]
        : []),
      { id: "github", group: "Elsewhere", label: "GitHub", run: external(profile.github) },
      { id: "linkedin", group: "Elsewhere", label: "LinkedIn", run: external(profile.linkedin) },
    ];
    return list;
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.keywords ?? ""} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    // Opening always starts from a clean slate.
    const show = () => {
      setQuery("");
      setActive(0);
      setNotice(null);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) setOpen(false);
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, show);
    };
  }, []);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const run = async (c: Command) => {
    await c.run();
    if (!c.stayOpen) setOpen(false);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[active]) {
      e.preventDefault();
      void run(filtered[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <span className="font-mono text-sm text-accent">$</span>
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-list"
                aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">esc</kbd>
            </div>

            <ul id="command-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches for “{query}”.</li>}
              {filtered.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                return (
                  <li key={c.id} role="presentation">
                    {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{header}</p>}
                    <button
                      id={`cmd-${c.id}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => void run(c)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${
                        i === active ? "bg-line text-fg" : "text-muted"
                      }`}
                    >
                      <span>{c.label}</span>
                      {c.hint && <span className="truncate pl-4 font-mono text-xs text-muted">{c.hint}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted">
              <span aria-live="polite">{notice ?? "↑↓ to move · ↵ to run"}</span>
              <span>⌘K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
