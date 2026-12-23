"use client";

import { Check, Loader2, X } from "lucide-react";
import type { ReactNode } from "react";

export type StepStatus = "pending" | "running" | "done" | "failed";

export interface AgentStep {
  id: string;
  label: ReactNode;
  status: StepStatus;
  /** One line about the result, e.g. "Found 12 tickets". */
  detail?: ReactNode;
}

export interface AgentStepsProps {
  steps: AgentStep[];
  /** Heading above the list. */
  title?: ReactNode;
  /** Shown when a step failed, e.g. a retry button. */
  failureAction?: ReactNode;
  className?: string;
}

const dot: Record<StepStatus, string> = {
  pending: "border border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-900",
  running: "bg-[color-mix(in_oklab,var(--a)_16%,transparent)] text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]",
  done: "bg-(--a) text-white",
  failed: "bg-red-600 text-white",
};

/**
 * The plan an agent is following, step by step, with what each step found.
 * People can see what's happening and where it went wrong.
 */
export function AgentSteps({ steps, title = "Plan", failureAction, className = "" }: AgentStepsProps) {
  const done = steps.filter((s) => s.status === "done").length;
  const failed = steps.some((s) => s.status === "failed");

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] w-full max-w-[340px] " + className}>
      <div className="mb-3 flex items-baseline justify-between">
        <b className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{title}</b>
        <span aria-live="polite" className="font-mono text-[11px] text-zinc-500">
          {failed ? "Stopped" : `${done} of ${steps.length} done`}
        </span>
      </div>
      <ol className="relative grid gap-3.5">
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[10px] w-px bg-zinc-200 dark:bg-zinc-700" />
        {steps.map((s) => (
          <li key={s.id} className="relative grid grid-cols-[22px_1fr] items-start gap-3">
            <span className={"z-10 grid size-[22px] place-items-center rounded-full " + dot[s.status]}>
              {s.status === "running" && <Loader2 size={13} className="animate-spin motion-reduce:animate-none" />}
              {s.status === "done" && <Check size={13} strokeWidth={3} />}
              {s.status === "failed" && <X size={13} strokeWidth={3} />}
            </span>
            <span className="pt-0.5">
              <span
                className={
                  "block text-[13.5px] " +
                  (s.status === "pending" ? "text-zinc-500 dark:text-zinc-400" : "text-zinc-900 dark:text-zinc-100")
                }
              >
                {s.label}
                <span className="sr-only">, {s.status}</span>
              </span>
              {s.detail && <span className="mt-0.5 block text-xs text-zinc-500">{s.detail}</span>}
            </span>
          </li>
        ))}
      </ol>
      {failed && failureAction && <div className="mt-4 pl-[34px]">{failureAction}</div>}
    </div>
  );
}
