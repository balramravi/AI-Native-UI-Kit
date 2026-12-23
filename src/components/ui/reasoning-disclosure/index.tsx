"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export interface ReasoningDisclosureProps {
  /** The steps the model took, in order. */
  steps?: ReactNode[];
  /** True while the model is still thinking. */
  thinking?: boolean;
  /** How long it thought, in seconds. Shown once thinking ends. */
  seconds?: number;
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const DEFAULT_STEPS = [
  "Read the three onboarding reports you attached.",
  "Grouped drop-off reasons: account linking, form length, unclear value.",
  "Checked each reason against the support tickets from March.",
  "Ranked fixes by expected impact and effort.",
];

/**
 * A collapsed summary of how the model reached its answer. Open it to see the
 * steps; keep it closed to stay focused on the answer.
 */
export function ReasoningDisclosure({
  steps = DEFAULT_STEPS,
  thinking = false,
  seconds = 12,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className = "",
}: ReasoningDisclosureProps) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const id = useId();

  const toggle = () => {
    if (openProp === undefined) setInner(!open);
    onOpenChange?.(!open);
  };

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] w-full max-w-[360px] " + className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
        className="group flex items-center gap-2 rounded-lg py-1 text-sm text-zinc-600 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <span
          aria-hidden="true"
          className={
            "size-2 rounded-full bg-(--a) " + (thinking ? "animate-pulse motion-reduce:animate-none" : "opacity-60")
          }
        />
        <span aria-live="polite">{thinking ? "Thinking…" : `Thought for ${seconds}s`}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={"transition-transform duration-200 " + (open ? "rotate-180" : "")}
        />
      </button>
      <div
        id={id}
        hidden={!open}
        className="mt-2 border-l-2 border-[color-mix(in_oklab,var(--a)_35%,transparent)] pl-4"
      >
        <ol className="grid gap-2.5">
          {steps.map((s, i) => (
            <li key={i} className="grid grid-cols-[18px_1fr] gap-2 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              <span className="font-mono text-[11px] text-zinc-500">{i + 1}.</span>
              <span>{s}</span>
            </li>
          ))}
          {thinking && (
            <li className="grid grid-cols-[18px_1fr] gap-2 text-[13px] text-zinc-500 dark:text-zinc-400">
              <span className="font-mono text-[11px]">{steps.length + 1}.</span>
              <span className="animate-pulse motion-reduce:animate-none">Working…</span>
            </li>
          )}
        </ol>
      </div>
    </div>
  );
}
