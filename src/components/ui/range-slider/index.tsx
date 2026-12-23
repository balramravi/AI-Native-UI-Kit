"use client";

import { useState, type ReactNode } from "react";

export interface RangeSliderProps {
  label?: ReactNode;
  min?: number;
  max?: number;
  step?: number;
  /** Smallest allowed distance between the two ends. */
  minGap?: number;
  /** Controlled `[low, high]`. */
  value?: [number, number];
  /** Initial `[low, high]` when uncontrolled. */
  defaultValue?: [number, number];
  onValueChange?: (value: [number, number]) => void;
  /** Formats the readout. Defaults to "120 – 400 words". */
  format?: (low: number, high: number) => string;
  /** Accessible names for the two thumbs. */
  thumbLabels?: [string, string];
  /** Number of tick marks under the track. 0 hides them. */
  ticks?: number;
  className?: string;
}

const css = `
.ai-range{-webkit-appearance:none;appearance:none;position:absolute;inset:0;width:100%;height:28px;margin:0;background:transparent;pointer-events:none}
.ai-range::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:24px;height:24px;border-radius:50%;background:#fff;border:1px solid rgba(15,25,45,.14);box-shadow:0 1px 2px rgba(15,25,45,.2),0 4px 10px rgba(15,25,45,.14);cursor:grab;transition:transform .12s}
.ai-range::-moz-range-thumb{pointer-events:auto;width:24px;height:24px;border-radius:50%;background:#fff;border:1px solid rgba(15,25,45,.14);box-shadow:0 1px 2px rgba(15,25,45,.2),0 4px 10px rgba(15,25,45,.14);cursor:grab}
.ai-range:active::-webkit-slider-thumb{transform:scale(1.12);cursor:grabbing}
.ai-range:focus-visible::-webkit-slider-thumb{outline:2px solid var(--ai-accent,#25765b);outline-offset:2px}
.ai-range:focus-visible::-moz-range-thumb{outline:2px solid var(--ai-accent,#25765b);outline-offset:2px}
`;

/** A two-thumb slider that sets a lower and an upper limit in one control. */
export function RangeSlider({
  label = "Answer length",
  min = 0,
  max = 800,
  step = 20,
  minGap = 40,
  value: valueProp,
  defaultValue = [120, 400],
  onValueChange,
  format = (a, b) => `${a} – ${b} words`,
  thumbLabels = ["Shortest answer, in words", "Longest answer, in words"],
  ticks = 9,
  className = "",
}: RangeSliderProps) {
  const [inner, setInner] = useState<[number, number]>(defaultValue);
  const [low, high] = valueProp ?? inner;

  const set = (next: [number, number]) => {
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };

  const pa = (low - min) / (max - min);
  const pb = (high - min) / (max - min);

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[300px] gap-3 " + className}>
      <style href="ai-range-slider" precedence="default">{css}</style>
      <div className="flex items-baseline justify-between text-[13.5px] text-zinc-900 dark:text-zinc-100">
        <span>{label}</span>
        <b aria-live="polite" className="font-mono text-[13px] font-medium text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]">
          {format(low, high)}
        </b>
      </div>
      <div className="relative h-7">
        <span className="absolute inset-x-0 top-[11px] h-1.5 rounded-full bg-zinc-200 shadow-[inset_0_1px_2px_rgba(15,25,45,.15)] dark:bg-zinc-700" />
        {/* The fill stops at each thumb's centre, which sits 12px in from the track ends. */}
        <span
          className="absolute top-[11px] h-1.5 rounded-full bg-(--a)"
          style={{
            left: `calc(${pa * 100}% + ${12 - pa * 24}px)`,
            right: `calc(${(1 - pb) * 100}% + ${12 - (1 - pb) * 24}px)`,
          }}
        />
        <input
          className="ai-range"
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          aria-label={thumbLabels[0]}
          onChange={(e) => set([Math.min(+e.target.value, high - minGap), high])}
        />
        <input
          className="ai-range"
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          aria-label={thumbLabels[1]}
          onChange={(e) => set([low, Math.max(+e.target.value, low + minGap)])}
        />
      </div>
      {ticks > 0 && (
        <div aria-hidden="true" className="flex justify-between px-[11px]">
          {Array.from({ length: ticks }, (_, i) => (
            <i key={i} className="h-[7px] w-0.5 rounded-[1px] bg-zinc-200 dark:bg-zinc-700" />
          ))}
        </div>
      )}
      <div aria-hidden="true" className="flex justify-between font-mono text-[11px] font-medium text-zinc-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
