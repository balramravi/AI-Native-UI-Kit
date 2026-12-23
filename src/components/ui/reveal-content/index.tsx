"use client";

import { ShieldAlert } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export interface RevealContentProps {
  /** The sensitive content. Blurred until the person chooses to see it. */
  children?: ReactNode;
  /** Short headline on the cover, e.g. "Medical detail hidden". */
  title?: ReactNode;
  /** Why it's hidden, in one line. */
  reason?: ReactNode;
  /** Note next to the button while hidden. */
  hiddenNote?: ReactNode;
  /** Note next to the button while shown. */
  shownNote?: ReactNode;
  revealLabel?: string;
  hideLabel?: string;
  /** Controlled state. */
  open?: boolean;
  /** Initial state when uncontrolled. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/** Sensitive output stays hidden until the person chooses to see it. */
export function RevealContent({
  children = "Recovery usually takes six to eight weeks. The first days involve swelling and some pain, and the stitches come out after about ten days. Here is what to expect each week…",
  title = "Medical detail hidden",
  reason = "This answer describes a procedure.",
  hiddenNote = "Hidden by your content setting",
  shownNote = "Shown for this answer only",
  revealLabel = "Show anyway",
  hideLabel = "Hide again",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className = "",
}: RevealContentProps) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const id = useId();

  const toggle = () => {
    if (openProp === undefined) setInner(!open);
    onOpenChange?.(!open);
  };

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[320px] gap-3 " + className}>
      <div className="relative overflow-hidden rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-800">
        <div
          id={id}
          aria-hidden={!open}
          // `inert` keeps hidden links and text out of reach of keyboard and screen readers.
          inert={!open}
          className={
            "text-[13.5px] leading-relaxed text-zinc-900 transition-[filter] duration-500 motion-reduce:transition-none dark:text-zinc-100 " +
            (open ? "" : "select-none blur-[6px]")
          }
        >
          {children}
        </div>
        <div
          className={
            "absolute inset-0 grid place-content-center justify-items-center gap-1 bg-zinc-100/40 text-center text-zinc-900 transition-opacity duration-300 dark:bg-zinc-800/40 dark:text-zinc-100 " +
            (open ? "pointer-events-none opacity-0" : "")
          }
        >
          <ShieldAlert size={22} className="text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]" aria-hidden="true" />
          <b className="text-[13.5px] font-medium">{title}</b>
          <small className="text-xs text-zinc-600 dark:text-zinc-300">{reason}</small>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2.5 text-xs text-zinc-500 dark:text-zinc-400">
        <span aria-live="polite">{open ? shownNote : hiddenNote}</span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={toggle}
          className="h-9 rounded-xl border border-zinc-300 bg-white px-3.5 text-[13px] font-medium text-zinc-700 shadow-[0_1px_2px_rgba(15,25,45,.08)] transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:text-white"
        >
          {open ? hideLabel : revealLabel}
        </button>
      </div>
    </div>
  );
}
