"use client";

import { PenLine, Sparkles, Wand2 } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export type AIBadgeKind = "generated" | "assisted" | "edited";

export interface AIBadgeProps {
  /** How much of this content the AI made. */
  kind?: AIBadgeKind;
  /** Optional model name, shown in the explanation. */
  model?: string;
  /** Override the label. */
  children?: ReactNode;
  className?: string;
}

const kinds: Record<AIBadgeKind, { label: string; icon: ReactNode; explain: string; tone: string }> = {
  generated: {
    label: "AI generated",
    icon: <Sparkles size={12} aria-hidden="true" />,
    explain: "Written by AI. Check the facts before you rely on it.",
    tone: "bg-(--a) text-white",
  },
  assisted: {
    label: "AI assisted",
    icon: <Wand2 size={12} aria-hidden="true" />,
    explain: "Written by a person, with AI suggestions.",
    tone: "bg-[color-mix(in_oklab,var(--a)_14%,transparent)] text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]",
  },
  edited: {
    label: "Edited by you",
    icon: <PenLine size={12} aria-hidden="true" />,
    explain: "Started by AI and changed by you.",
    tone: "border border-zinc-300 text-zinc-700 dark:border-zinc-600 dark:text-zinc-300",
  },
};

/**
 * Marks content the AI made or helped with. Hover or focus it for a one-line
 * explanation of what that means.
 */
export function AIBadge({ kind = "generated", model, children, className = "" }: AIBadgeProps) {
  const k = kinds[kind];
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span className="[--a:var(--ai-accent,#25765b)] relative inline-flex">
      <button
        type="button"
        aria-describedby={id}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className={
          "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-[11.5px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) " +
          k.tone +
          " " +
          className
        }
      >
        {k.icon}
        {children ?? k.label}
      </button>
      <span
        id={id}
        role="tooltip"
        className={
          "absolute bottom-full left-1/2 z-20 mb-2 w-56 -translate-x-1/2 rounded-lg bg-zinc-900 px-3 py-2 text-xs leading-snug text-white shadow-lg transition-opacity dark:bg-zinc-700 " +
          (open ? "opacity-100" : "pointer-events-none opacity-0")
        }
      >
        {k.explain}
        {model && <span className="mt-1 block text-zinc-400">Model: {model}</span>}
      </span>
    </span>
  );
}
