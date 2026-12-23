"use client";

import { useEffect, useState, type ReactNode } from "react";

export interface VoiceSwitchProps {
  label?: ReactNode;
  /** Note while off. */
  offDescription?: ReactNode;
  /** Note while listening. */
  onDescription?: ReactNode;
  /** Controlled state. */
  checked?: boolean;
  /** Initial state when uncontrolled. */
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /**
   * Live input level from 0 to 1, e.g. from an `AnalyserNode`. When omitted the
   * meter animates on its own while on, as a demo.
   */
  level?: number;
  /** Number of bars in the meter. */
  bars?: number;
  disabled?: boolean;
  className?: string;
}

/**
 * A voice-mode switch with a level meter, so people can see the mic is live
 * before they start talking.
 */
export function VoiceSwitch({
  label = "Voice mode",
  offDescription = "Off. Tap to talk instead of typing.",
  onDescription = "Listening… speak naturally.",
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  level,
  bars = 15,
  disabled = false,
  className = "",
}: VoiceSwitchProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checkedProp ?? inner;
  // Random demo levels, only used while on and no real `level` is passed.
  const [demo, setDemo] = useState<number[] | null>(null);
  const animate = on && level === undefined;

  useEffect(() => {
    if (!animate) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => setDemo(Array.from({ length: bars }, () => (still ? 0.35 : Math.random())));
    tick();
    if (still) return;
    const t = setInterval(tick, 120);
    return () => clearInterval(t);
  }, [animate, bars]);

  const mid = (k: number) => 1 - Math.abs(k - (bars - 1) / 2) / (bars / 2 + 0.5);
  const heights = Array.from({ length: bars }, (_, k) => {
    if (!on) return 6;
    const v = level ?? demo?.[k] ?? 0;
    return 6 + v * 46 * mid(k);
  });

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[320px] gap-4 " + className}>
      <label
        className={
          "group relative grid grid-cols-[1fr_auto] items-center gap-3.5 " +
          (disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")
        }
      >
        <span>
          <b className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</b>
          <small aria-live="polite" className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
            {on ? onDescription : offDescription}
          </small>
        </span>
        <input
          type="checkbox"
          role="switch"
          className="peer absolute size-px opacity-0"
          checked={on}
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
            "after:transition-transform after:duration-300 after:ease-[cubic-bezier(.3,1.4,.5,1)] peer-checked:after:translate-x-5"
          }
        />
      </label>
      <div aria-hidden="true" className="flex h-16 items-center justify-center gap-[5px] rounded-2xl bg-zinc-100 dark:bg-zinc-800">
        {heights.map((h, i) => (
          <i
            key={i}
            style={{ height: h }}
            className={
              "w-1.5 rounded-[3px] transition-[height,background] duration-100 " +
              (on ? "bg-(--a)" : "bg-zinc-300 dark:bg-zinc-600")
            }
          />
        ))}
      </div>
    </div>
  );
}
