"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface SegmentOption {
  value: string;
  label: ReactNode;
  /** Short note shown under the control while this option is picked. */
  hint?: string;
}

export interface SegmentedControlProps {
  options?: SegmentOption[];
  /** Controlled value. */
  value?: string;
  /** Initial value when uncontrolled. Defaults to the middle option. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Visible label above the control. */
  label?: ReactNode;
  /** Extra content under the control, e.g. a preview of the result. */
  children?: ReactNode;
  className?: string;
}

const DEFAULT_OPTIONS: SegmentOption[] = [
  { value: "short", label: "Short", hint: "about 50 words" },
  { value: "balanced", label: "Balanced", hint: "about 150 words" },
  { value: "detailed", label: "Detailed", hint: "400+ words" },
];

/**
 * One choice from a few, with a sliding indicator. Works as a radio group:
 * arrow keys move the selection.
 */
export function SegmentedControl({
  options = DEFAULT_OPTIONS,
  value: valueProp,
  defaultValue,
  onValueChange,
  label = "Response length",
  children,
  className = "",
}: SegmentedControlProps) {
  const [inner, setInner] = useState(
    defaultValue ?? options[Math.floor(options.length / 2)]?.value,
  );
  const value = valueProp ?? inner;
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  const labelId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const pick = (i: number, focus = false) => {
    const next = options[i].value;
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
    if (focus) refs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    pick((i + d + options.length) % options.length, true);
  };

  const hint = options[index]?.hint;

  return (
    <div
      className={
        "[--a:var(--ai-accent,#25765b)] grid w-full max-w-[300px] justify-items-center gap-3 " + className
      }
    >
      {label && (
        <span id={labelId} className="text-[12.5px] text-zinc-600 dark:text-zinc-400">
          {label}
        </span>
      )}
      <div
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        className="relative grid w-full rounded-[14px] border border-zinc-300 bg-zinc-100 p-1 dark:border-zinc-700 dark:bg-zinc-800"
        style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}
      >
        <span
          aria-hidden="true"
          className="absolute top-1 bottom-1 left-1 rounded-[10px] bg-white ring-1 ring-zinc-400 shadow-[0_1px_2px_rgba(15,25,45,.12),0_4px_10px_rgba(15,25,45,.08)] dark:ring-zinc-500 transition-transform duration-300 ease-[cubic-bezier(.3,1.4,.5,1)] motion-reduce:transition-none dark:bg-zinc-950"
          style={{
            width: `calc((100% - 8px) / ${options.length})`,
            transform: `translateX(${index * 100}%)`,
          }}
        />
        {options.map((o, i) => (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={i === index}
            tabIndex={i === index ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={
              "relative z-10 h-[38px] rounded-[10px] text-[13.5px] font-medium transition-colors " +
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) " +
              (i === index ? "font-semibold text-zinc-900 dark:text-white" : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300")
            }
          >
            {o.label}
          </button>
        ))}
      </div>
      {children}
      {hint && (
        <span aria-live="polite" className="font-mono text-[11.5px] font-medium text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]">
          {hint}
        </span>
      )}
    </div>
  );
}
