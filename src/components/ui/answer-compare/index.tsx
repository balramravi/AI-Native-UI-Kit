"use client";

import { Check } from "lucide-react";
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

export interface AnswerDraft {
  id: string;
  label: string;
  content: ReactNode;
  /** A word or two on how this draft differs, e.g. "Shorter". */
  note?: string;
}

export interface AnswerCompareProps {
  drafts?: AnswerDraft[];
  /** Fires with the draft the person keeps. */
  onChoose?: (id: string) => void;
  className?: string;
}

const DEFAULT_DRAFTS: AnswerDraft[] = [
  {
    id: "a",
    label: "Draft A",
    note: "Direct",
    content: "Cut the sign-up form to three fields and let people explore before linking an account.",
  },
  {
    id: "b",
    label: "Draft B",
    note: "Warmer",
    content: "Welcome people with one clear first task, then ask for details only when they're needed. Fewer fields up front means more people finish.",
  },
];

/**
 * Two or more versions of an answer, one tab each, so people can compare and
 * keep the one they prefer instead of regenerating blindly.
 */
export function AnswerCompare({ drafts = DEFAULT_DRAFTS, onChoose, className = "" }: AnswerCompareProps) {
  const [tab, setTab] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const id = useId();
  const draft = drafts[tab];

  const onKey = (e: KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const next = (tab + d + drafts.length) % drafts.length;
    setTab(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div
      className={
        "[--a:var(--ai-accent,#25765b)] w-full max-w-[360px] rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900 " +
        className
      }
    >
      <div role="tablist" aria-label="Answer drafts" className="flex gap-1 rounded-xl bg-zinc-100 p-1 dark:bg-zinc-800">
        {drafts.map((d, i) => (
          <button
            key={d.id}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === tab}
            aria-controls={`${id}-panel`}
            tabIndex={i === tab ? 0 : -1}
            onClick={() => setTab(i)}
            onKeyDown={onKey}
            className={
              "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors " +
              (i === tab
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-white"
                : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400")
            }
          >
            {chosen === d.id && <Check size={13} className="text-(--a)" aria-label="kept" />}
            {d.label}
            {d.note && <span className="font-normal text-zinc-400">· {d.note}</span>}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${tab}`}
        className="min-h-24 px-1.5 pt-3 pb-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
      >
        {draft.content}
      </div>
      <div className="flex items-center justify-between px-1.5">
        <span aria-live="polite" className="text-xs text-zinc-500">
          {chosen ? `Kept ${drafts.find((d) => d.id === chosen)?.label}` : `${tab + 1} of ${drafts.length}`}
        </span>
        <button
          type="button"
          onClick={() => {
            setChosen(draft.id);
            onChoose?.(draft.id);
          }}
          disabled={chosen === draft.id}
          className="h-8 rounded-lg bg-(--a) px-3 text-[12.5px] font-medium text-white transition hover:brightness-110 disabled:opacity-50"
        >
          {chosen === draft.id ? "Kept" : "Keep this one"}
        </button>
      </div>
    </div>
  );
}
