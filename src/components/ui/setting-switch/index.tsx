"use client";

import { useState, type ReactNode } from "react";

export interface SettingSwitchProps {
  /** What the setting is. */
  label: ReactNode;
  /** Note shown while on: what this means for the person's data. */
  onDescription?: ReactNode;
  /** Note shown while off. */
  offDescription?: ReactNode;
  /** Fixed note, e.g. why the switch is disabled. Overrides the on/off notes. */
  description?: ReactNode;
  /** Controlled state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * An on/off setting whose note changes with its state, so people know what
 * each state means for them.
 */
export function SettingSwitch({
  label,
  onDescription,
  offDescription,
  description,
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  className = "",
}: SettingSwitchProps) {
  const [inner, setInner] = useState(defaultChecked);
  const checked = checkedProp ?? inner;
  const note = description ?? (checked ? onDescription : offDescription);

  return (
    <label
      className={
        "[--a:var(--ai-accent,#25765b)] relative grid w-full grid-cols-[1fr_auto] items-center gap-3.5 " +
        (disabled ? "cursor-not-allowed opacity-50 " : "cursor-pointer ") +
        "group " +
        className
      }
    >
      <span>
        <b className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</b>
        {note && (
          <small aria-live="polite" className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
            {note}
          </small>
        )}
      </span>
      <input
        type="checkbox"
        role="switch"
        className="peer absolute size-px opacity-0"
        checked={checked}
        disabled={disabled}
        onChange={(e) => {
          if (checkedProp === undefined) setInner(e.target.checked);
          onCheckedChange?.(e.target.checked);
        }}
      />
      <span
        aria-hidden="true"
        className={
          "relative h-[30px] w-[50px] rounded-full bg-zinc-200 ring-1 ring-inset ring-zinc-500 transition-colors duration-200 dark:bg-zinc-700 dark:ring-zinc-500 peer-checked:ring-0 " +
          "peer-checked:bg-(--a) peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--a) " +
          "after:absolute after:top-[3px] after:left-[3px] after:size-6 after:rounded-full after:bg-white after:shadow-[0_1px_2px_rgba(15,25,45,.25),0_3px_6px_rgba(15,25,45,.12)] " +
          "after:transition-[transform,width] after:duration-300 after:ease-[cubic-bezier(.3,1.4,.5,1)] motion-reduce:after:transition-none " +
          "peer-checked:after:translate-x-5 group-active:after:w-7 peer-checked:group-active:after:translate-x-4"
        }
      />
    </label>
  );
}
