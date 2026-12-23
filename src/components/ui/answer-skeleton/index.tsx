"use client";

import { useEffect, useState } from "react";

export interface AnswerSkeletonProps {
  /** What the model is doing, shown in turn. The last one stays. */
  stages?: string[];
  /** Milliseconds per stage. */
  interval?: number;
  /** Number of placeholder lines. */
  lines?: number;
  className?: string;
}

const DEFAULT_STAGES = ["Reading 3 sources", "Comparing findings", "Writing the answer"];

const widths = [100, 92, 97, 64, 88, 72];

/**
 * A placeholder for an answer that's on its way, with a line about what the
 * model is doing, so the wait doesn't feel stuck.
 */
export function AnswerSkeleton({
  stages = DEFAULT_STAGES,
  interval = 1600,
  lines = 4,
  className = "",
}: AnswerSkeletonProps) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (stage >= stages.length - 1) return;
    const t = setTimeout(() => setStage((s) => s + 1), interval);
    return () => clearTimeout(t);
  }, [stage, stages.length, interval]);

  return (
    <div
      role="status"
      aria-busy="true"
      className={"[--a:var(--ai-accent,#25765b)] w-full max-w-[340px] rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 " + className}
    >
      <div className="mb-4 flex items-center gap-2 text-[13px] text-zinc-600 dark:text-zinc-400">
        <span className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-(--a) opacity-60 motion-reduce:animate-none" />
          <span className="relative size-2 rounded-full bg-(--a)" />
        </span>
        <span key={stage} className="animate-[sk-in_.4s_ease-out] motion-reduce:animate-none">
          {stages[stage]}…
        </span>
      </div>
      <div aria-hidden="true" className="grid gap-2.5">
        {Array.from({ length: lines }, (_, i) => (
          <span
            key={i}
            className="h-2.5 animate-[sk-shine_1.6s_linear_infinite] rounded-full bg-[linear-gradient(90deg,#f4f4f5_0%,color-mix(in_oklab,var(--a)_16%,#f4f4f5)_50%,#f4f4f5_100%)] bg-[length:200%_100%] motion-reduce:animate-none dark:bg-[linear-gradient(90deg,#27272a_0%,color-mix(in_oklab,var(--a)_30%,#27272a)_50%,#27272a_100%)]"
            style={{ width: `${widths[i % widths.length]}%`, animationDelay: `${i * 120}ms` }}
          />
        ))}
      </div>
      <style href="ai-answer-skeleton" precedence="default">
        {`@keyframes sk-shine{from{background-position:100% 0}to{background-position:-100% 0}}@keyframes sk-in{from{opacity:0;transform:translateY(4px)}}`}
      </style>
    </div>
  );
}
