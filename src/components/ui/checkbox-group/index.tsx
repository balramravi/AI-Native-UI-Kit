"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export interface CheckboxOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
}

export interface CheckboxGroupProps {
  options?: CheckboxOption[];
  /** Label for the parent box that selects every option. */
  allLabel?: ReactNode;
  /** Controlled selected values. */
  value?: string[];
  /** Initial selected values when uncontrolled. */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** Summary under the list. Return an empty string to hide it. */
  summary?: (selected: number, total: number) => string;
  className?: string;
}

const DEFAULT_OPTIONS: CheckboxOption[] = [
  { value: "docs", label: "Company docs", description: "Wikis, specs and policies" },
  { value: "chat", label: "Team chat", description: "Channels you belong to" },
  { value: "web", label: "The web", description: "Public pages, cited" },
];

const defaultSummary = (n: number, total: number) =>
  n ? `${n} of ${total} sources` : "No sources: the AI answers from its training only";

const box =
  "grid size-[22px] shrink-0 place-items-center rounded-[7px] border border-zinc-400 bg-zinc-100 shadow-[inset_0_1px_2px_rgba(15,25,45,.12)] transition-[background,transform] duration-200 dark:border-zinc-500 dark:bg-zinc-800 " +
  "group-active:scale-90 peer-checked:border-(--a) peer-checked:bg-(--a) peer-checked:shadow-none peer-indeterminate:border-(--a) peer-indeterminate:bg-(--a) peer-indeterminate:shadow-none " +
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--a) " +
  "after:hidden peer-checked:after:block peer-checked:after:h-[5px] peer-checked:after:w-2.5 peer-checked:after:-translate-y-px peer-checked:after:-rotate-45 peer-checked:after:border-b-2 peer-checked:after:border-l-2 peer-checked:after:border-white " +
  "peer-indeterminate:after:block peer-indeterminate:after:h-0.5 peer-indeterminate:after:w-2.5 peer-indeterminate:after:rotate-0 peer-indeterminate:after:translate-y-0 peer-indeterminate:after:border-0 peer-indeterminate:after:rounded-[1px] peer-indeterminate:after:bg-white";

/**
 * Pick what the AI may use, with a parent box that shows a mixed state when
 * only some options are on.
 */
export function CheckboxGroup({
  options = DEFAULT_OPTIONS,
  allLabel = "All sources",
  value: valueProp,
  defaultValue = ["docs", "chat"],
  onValueChange,
  summary = defaultSummary,
  className = "",
}: CheckboxGroupProps) {
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const n = options.filter((o) => value.includes(o.value)).length;
  const all = n === options.length;
  const mixed = n > 0 && !all;
  const allRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = mixed;
  }, [mixed]);

  const set = (next: string[]) => {
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };

  const text = summary(n, options.length);

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[320px] gap-2.5 " + className}>
      <label className="group relative flex cursor-pointer items-center gap-3 border-b border-zinc-200 pt-1 pb-2.5 dark:border-zinc-800">
        <input
          ref={allRef}
          type="checkbox"
          className="peer absolute size-px opacity-0"
          checked={all}
          aria-checked={mixed ? "mixed" : all}
          onChange={() => set(all ? [] : options.map((o) => o.value))}
        />
        <span aria-hidden="true" className={box} />
        <b className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{allLabel}</b>
      </label>
      {options.map((o) => (
        <label key={o.value} className="group relative flex cursor-pointer items-center gap-3 py-1 pl-5">
          <input
            type="checkbox"
            className="peer absolute size-px opacity-0"
            checked={value.includes(o.value)}
            onChange={(e) =>
              set(e.target.checked ? [...value, o.value] : value.filter((v) => v !== o.value))
            }
          />
          <span aria-hidden="true" className={box} />
          <span>
            <b className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{o.label}</b>
            {o.description && (
              <small className="block text-xs text-zinc-500 dark:text-zinc-400">{o.description}</small>
            )}
          </span>
        </label>
      ))}
      {text && (
        <span aria-live="polite" className="mt-1 font-mono text-[11.5px] font-medium text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]">
          {text}
        </span>
      )}
    </div>
  );
}
