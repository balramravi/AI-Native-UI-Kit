"use client";

import { useState } from "react";

export interface ToneChannel {
  id: string;
  label: string;
  value: number;
}

export interface ToneMixerProps {
  /** The faders, 0–100 each. */
  channels?: ToneChannel[];
  onChange?: (values: Record<string, number>) => void;
  /**
   * Builds the live sample from the current values. Return `null` to hide it.
   * The default writes a sentence from `warmth`, `creativity` and `detail`.
   */
  preview?: ((values: Record<string, number>) => string) | null;
  className?: string;
}

const DEFAULT_CHANNELS: ToneChannel[] = [
  { id: "warmth", label: "Warmth", value: 70 },
  { id: "creativity", label: "Creativity", value: 45 },
  { id: "detail", label: "Detail", value: 25 },
];

const band = <T,>(v: number, options: [T, T, T]) => options[v < 34 ? 0 : v < 67 ? 1 : 2];

function defaultPreview(v: Record<string, number>) {
  return (
    band(v.warmth ?? 50, ["Your report is ready.", "Your report is ready to review.", "Good news, your report is ready!"]) +
    band(v.creativity ?? 50, ["", " It covers three trends.", " It reads like a map of where things are heading."]) +
    band(v.detail ?? 50, ["", " Start with the summary.", " Start with the summary, then check the risks on page 2."])
  );
}

const css = `
.ai-fader{-webkit-appearance:none;appearance:none;writing-mode:vertical-lr;direction:rtl;width:34px;height:130px;background:transparent;cursor:pointer}
.ai-fader::-webkit-slider-runnable-track{width:6px;border-radius:3px;background:color-mix(in oklab,currentColor 22%,transparent)}
.ai-fader::-moz-range-track{width:6px;border-radius:3px;background:color-mix(in oklab,currentColor 22%,transparent)}
.ai-fader::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:20px;margin-left:-12px;border-radius:7px;border:1px solid rgba(15,25,45,.14);background:#fff linear-gradient(var(--ai-accent,#25765b),var(--ai-accent,#25765b)) center/14px 3px no-repeat;box-shadow:0 1px 2px rgba(15,25,45,.25),0 3px 8px rgba(15,25,45,.15)}
.ai-fader::-moz-range-thumb{width:30px;height:20px;border-radius:7px;border:1px solid rgba(15,25,45,.14);background:#fff linear-gradient(var(--ai-accent,#25765b),var(--ai-accent,#25765b)) center/14px 3px no-repeat;box-shadow:0 1px 2px rgba(15,25,45,.25),0 3px 8px rgba(15,25,45,.15)}
.ai-fader:focus-visible{outline:2px solid var(--ai-accent,#25765b);outline-offset:2px;border-radius:8px}
`;

/** A few vertical faders that shape how an answer sounds, with a live sample. */
export function ToneMixer({
  channels = DEFAULT_CHANNELS,
  onChange,
  preview = defaultPreview,
  className = "",
}: ToneMixerProps) {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(channels.map((c) => [c.id, c.value])),
  );

  const update = (id: string, v: number) => {
    const next = { ...values, [id]: v };
    setValues(next);
    onChange?.(next);
  };

  return (
    <div className={"grid w-full justify-items-center gap-3.5 " + className}>
      <style href="ai-tone-mixer" precedence="default">{css}</style>
      <div className="flex gap-6 rounded-[20px] bg-zinc-100 px-5 pt-4 pb-3 text-zinc-500 shadow-[inset_0_1px_3px_rgba(15,25,45,.1)] dark:bg-zinc-800 dark:text-zinc-400">
        {channels.map((c) => (
          <label key={c.id} className="grid justify-items-center gap-2.5">
            <span className="font-mono text-[10px] font-medium tracking-widest uppercase">{c.label}</span>
            <input
              className="ai-fader"
              type="range"
              min={0}
              max={100}
              value={values[c.id]}
              aria-label={c.label}
              onChange={(e) => update(c.id, +e.target.value)}
            />
            <b className="font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">{values[c.id]}</b>
          </label>
        ))}
      </div>
      {preview && (
        <p aria-live="polite" className="min-h-10 max-w-[290px] text-center text-[13px] leading-normal text-zinc-600 dark:text-zinc-300">
          {preview(values)}
        </p>
      )}
    </div>
  );
}
