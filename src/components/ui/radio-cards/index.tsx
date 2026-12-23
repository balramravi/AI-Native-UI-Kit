"use client";

import { useId, useState, type ReactNode } from "react";

export interface RadioCardOption {
  value: string;
  label: ReactNode;
  /** What this option is good at, in plain words. */
  description?: ReactNode;
  /** Optional 1–3 bar meter, e.g. relative speed. */
  level?: 1 | 2 | 3;
  /** Spoken text for the meter, e.g. "Speed: high". */
  levelLabel?: string;
}

export interface RadioCardsProps {
  options?: RadioCardOption[];
  /** Controlled value. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Accessible name for the group. */
  label?: string;
  /** Form field name. Generated when omitted. */
  name?: string;
  className?: string;
}

const DEFAULT_OPTIONS: RadioCardOption[] = [
  { value: "fast", label: "Fast", description: "Quick drafts and everyday questions", level: 3, levelLabel: "Speed: high" },
  { value: "balanced", label: "Balanced", description: "Good answers at a steady pace", level: 2, levelLabel: "Speed: medium" },
  { value: "deep", label: "Deep", description: "Takes longer, thinks step by step", level: 1, levelLabel: "Speed: low" },
];

/**
 * Choose between options by what each one is good at, such as models
 * described by speed and depth rather than by name.
 */
export function RadioCards({
  options = DEFAULT_OPTIONS,
  value: valueProp,
  defaultValue = "balanced",
  onValueChange,
  label = "Model",
  name,
  className = "",
}: RadioCardsProps) {
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const auto = useId();

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[320px] gap-1.5 " + className}
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <label
            key={o.value}
            className={
              "group relative grid cursor-pointer grid-cols-[22px_1fr_auto] items-center gap-3 rounded-[14px] px-3 py-2.5 transition-colors duration-200 " +
              (on ? "bg-[color-mix(in_oklab,var(--a)_14%,transparent)]" : "hover:bg-zinc-100 dark:hover:bg-zinc-800/60")
            }
          >
            <input
              type="radio"
              name={name ?? auto}
              value={o.value}
              checked={on}
              onChange={() => {
                if (valueProp === undefined) setInner(o.value);
                onValueChange?.(o.value);
              }}
              className="peer absolute size-px opacity-0"
            />
            <span
              aria-hidden="true"
              className={
                "grid size-[22px] place-items-center rounded-full transition-transform group-active:scale-90 " +
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--a) " +
                (on
                  ? "bg-white shadow-[0_0_0_2px_var(--a)] dark:bg-zinc-950"
                  : "border border-zinc-400 bg-zinc-100 shadow-[inset_0_1px_2px_rgba(15,25,45,.12)] dark:border-zinc-500 dark:bg-zinc-800")
              }
            >
              <span
                className={
                  "size-2.5 rounded-full bg-(--a) transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] motion-reduce:transition-none " +
                  (on ? "scale-100" : "scale-0")
                }
              />
            </span>
            <span>
              <b className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{o.label}</b>
              {o.description && (
                <small className="block text-xs text-zinc-500 dark:text-zinc-400">{o.description}</small>
              )}
            </span>
            {o.level && (
              <span role="img" aria-label={o.levelLabel ?? `Level ${o.level} of 3`} className="inline-flex items-end gap-[3px]">
                {[6, 10, 14].map((h, i) => (
                  <i
                    key={h}
                    style={{ height: h }}
                    className={"w-1 rounded-sm " + (i < o.level! ? "bg-(--a)" : "bg-zinc-300 dark:bg-zinc-600")}
                  />
                ))}
              </span>
            )}
          </label>
        );
      })}
    </div>
  );
}
