"use client";

import { CornerDownLeft, Search, Sparkles } from "lucide-react";
import { useId, useMemo, useState, type KeyboardEvent, type ReactNode } from "react";

export interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon?: ReactNode;
  /** Extra words that should match a search. */
  keywords?: string;
  /** Short hint on the right, e.g. a shortcut. */
  hint?: string;
}

export interface CommandMenuProps {
  items?: CommandItem[];
  placeholder?: string;
  /** Fires with the chosen item. */
  onSelect?: (item: CommandItem) => void;
  /**
   * Fires when nothing matches and the person chooses to ask the AI instead.
   * Omit to hide the "Ask AI" row.
   */
  onAsk?: (query: string) => void;
  className?: string;
}

const DEFAULT_ITEMS: CommandItem[] = [
  { id: "summarize", label: "Summarize this page", group: "Ask AI", keywords: "tldr short", hint: "S" },
  { id: "rewrite", label: "Rewrite in plain words", group: "Ask AI", keywords: "simplify clarity", hint: "R" },
  { id: "translate", label: "Translate to…", group: "Ask AI", keywords: "language", hint: "T" },
  { id: "actions", label: "Find action items", group: "Ask AI", keywords: "todo tasks" },
  { id: "new-chat", label: "New chat", group: "Go to", keywords: "conversation" },
  { id: "history", label: "Chat history", group: "Go to", keywords: "past recent" },
  { id: "settings", label: "Data & memory settings", group: "Go to", keywords: "privacy preferences" },
];

/**
 * A searchable list of AI actions and destinations. Arrow keys move, Enter
 * runs. When nothing matches, the query can go straight to the AI.
 * Render it inline or inside your own dialog.
 */
export function CommandMenu({
  items = DEFAULT_ITEMS,
  placeholder = "Ask AI or search…",
  onSelect,
  onAsk,
  className = "",
}: CommandMenuProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const id = useId();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.keywords ?? ""}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  const askRow = onAsk && query.trim() ? 1 : 0;
  const total = matches.length + askRow;
  const current = Math.min(active, Math.max(0, total - 1));

  const run = (index: number) => {
    if (index < matches.length) onSelect?.(matches[index]);
    else if (askRow) onAsk?.(query.trim());
  };

  const onKey = (e: KeyboardEvent) => {
    if (!total) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current + (e.key === "ArrowDown" ? 1 : -1) + total) % total);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(current);
    }
  };

  const groups = [...new Set(matches.map((m) => m.group))];
  const optId = (i: number) => `${id}-opt-${i}`;

  const row = (selected: boolean) =>
    "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm " +
    (selected
      ? "bg-[color-mix(in_oklab,var(--a)_12%,transparent)] text-zinc-900 dark:text-white"
      : "text-zinc-700 dark:text-zinc-300");

  return (
    <div
      className={
        "[--a:var(--ai-accent,#25765b)] w-full max-w-[380px] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_12px_32px_-12px_rgba(15,25,45,.25)] dark:border-zinc-800 dark:bg-zinc-900 " +
        className
      }
    >
      <div className="flex items-center gap-2.5 border-b border-zinc-200 px-3.5 dark:border-zinc-800">
        <Search size={16} className="shrink-0 text-zinc-400" aria-hidden="true" />
        <input
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-activedescendant={total ? optId(current) : undefined}
          aria-label="Command"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKey}
          placeholder={placeholder}
          className="h-12 w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
        />
        <kbd className="rounded-md border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700">
          ⌘K
        </kbd>
      </div>
      <div id={`${id}-list`} role="listbox" aria-label="Commands" className="max-h-72 overflow-y-auto p-1.5">
        {groups.map((g) => (
          <div key={g} role="group" aria-label={g}>
            <div className="px-3 pt-2 pb-1 font-mono text-[10.5px] font-medium tracking-widest text-zinc-500 uppercase">
              {g}
            </div>
            {matches.map((m, i) =>
              m.group !== g ? null : (
                <div
                  key={m.id}
                  id={optId(i)}
                  role="option"
                  aria-selected={i === current}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(i)}
                  className={row(i === current)}
                >
                  <span className="text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]" aria-hidden="true">
                    {m.icon ?? (m.group === "Ask AI" ? <Sparkles size={15} /> : <CornerDownLeft size={15} />)}
                  </span>
                  <span className="flex-1">{m.label}</span>
                  {m.hint && <kbd className="font-mono text-[11px] text-zinc-400">{m.hint}</kbd>}
                </div>
              ),
            )}
          </div>
        ))}
        {askRow === 1 && (
          <div
            id={optId(matches.length)}
            role="option"
            aria-selected={current === matches.length}
            onMouseMove={() => setActive(matches.length)}
            onClick={() => run(matches.length)}
            className={row(current === matches.length) + " mt-1"}
          >
            <Sparkles size={15} className="text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]" aria-hidden="true" />
            <span className="flex-1 truncate">
              Ask AI: <b className="font-medium">“{query.trim()}”</b>
            </span>
            <CornerDownLeft size={14} className="text-zinc-400" aria-hidden="true" />
          </div>
        )}
        {!total && <p className="px-3 py-6 text-center text-sm text-zinc-500">No commands match.</p>}
      </div>
    </div>
  );
}
