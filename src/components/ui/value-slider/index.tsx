"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";

export interface ValueSliderProps {
  label?: ReactNode;
  min?: number;
  max?: number;
  step?: number;
  /** Controlled value. */
  value?: number;
  /** Initial value when uncontrolled. */
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Unit after the number, e.g. "%". */
  unit?: string;
  /** Plain-words reading of the value, shown under the slider. */
  describe?: (value: number) => string;
  /** Show the dot preview: dots spread out as the value rises. */
  preview?: boolean;
  className?: string;
}

const defaultDescribe = (v: number) => (v < 34 ? "Predictable" : v < 67 ? "Balanced" : "Surprising");

// A fixed seed so the server and the browser draw the same dots.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const css = `
.ai-value{-webkit-appearance:none;appearance:none;width:100%;height:28px;margin:0;border-radius:3px;cursor:pointer;
background:linear-gradient(var(--ai-accent,#25765b),var(--ai-accent,#25765b)) 0 50%/var(--p,40%) 6px no-repeat,linear-gradient(var(--ai-track,#e4e4e7),var(--ai-track,#e4e4e7)) 0 50%/100% 6px no-repeat}
.dark .ai-value{--ai-track:#3f3f46}
.ai-value::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;border:1px solid rgba(15,25,45,.14);box-shadow:0 1px 2px rgba(15,25,45,.2),0 4px 10px rgba(15,25,45,.14);cursor:grab;transition:transform .12s}
.ai-value::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:1px solid rgba(15,25,45,.14);box-shadow:0 1px 2px rgba(15,25,45,.2),0 4px 10px rgba(15,25,45,.14);cursor:grab}
.ai-value:active::-webkit-slider-thumb{transform:scale(1.12);cursor:grabbing}
.ai-value:focus-visible{outline:none}
.ai-value:focus-visible::-webkit-slider-thumb{outline:2px solid var(--ai-accent,#25765b);outline-offset:2px}
.ai-value:focus-visible::-moz-range-thumb{outline:2px solid var(--ai-accent,#25765b);outline-offset:2px}
`;

/** One value with a live preview of what it changes, such as creativity. */
export function ValueSlider({
  label = "Creativity",
  min = 0,
  max = 100,
  step = 1,
  value: valueProp,
  defaultValue = 40,
  onValueChange,
  unit = "%",
  describe = defaultDescribe,
  preview = true,
  className = "",
}: ValueSliderProps) {
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const p = (value - min) / (max - min);

  const dots = useMemo(() => {
    const rnd = seeded(20261222);
    return Array.from({ length: 21 }, (_, i) => ({
      gx: 20 + (i % 7) * 10,
      gy: 30 + Math.floor(i / 7) * 20,
      rx: rnd() * 2 - 1,
      ry: rnd() * 2 - 1,
    }));
  }, []);

  const text = describe(value);

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[300px] gap-3 " + className}>
      <style href="ai-value-slider" precedence="default">{css}</style>
      {preview && (
        <div aria-hidden="true" className="relative h-24 overflow-hidden rounded-2xl bg-zinc-100 shadow-[inset_0_1px_3px_rgba(15,25,45,.1)] dark:bg-zinc-800">
          {dots.map((d, i) => (
            <i
              key={i}
              className="absolute -m-[5px] size-2.5 rounded-full bg-(--a) transition-[left,top,opacity] duration-500 ease-[cubic-bezier(.3,1.3,.5,1)] motion-reduce:transition-none"
              style={{
                left: `${Math.min(95, Math.max(5, d.gx + d.rx * p * 45))}%`,
                top: `${Math.min(90, Math.max(10, d.gy + d.ry * p * 45))}%`,
                opacity: 0.55 + p * 0.45,
              }}
            />
          ))}
        </div>
      )}
      <div className="flex items-baseline justify-between text-[13.5px] text-zinc-900 dark:text-zinc-100">
        <span>{label}</span>
        <b className="font-mono text-xs font-medium text-zinc-500">
          <em className="font-sans text-3xl font-normal tracking-tight text-zinc-900 not-italic dark:text-zinc-100">{value}</em>
          {unit}
        </b>
      </div>
      <input
        className="ai-value"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={typeof label === "string" ? label : undefined}
        aria-valuetext={text ? `${value}${unit}, ${text}` : undefined}
        style={{ "--p": `${p * 100}%` } as CSSProperties}
        onChange={(e) => {
          const v = +e.target.value;
          if (valueProp === undefined) setInner(v);
          onValueChange?.(v);
        }}
      />
      {text && (
        <span aria-live="polite" className="justify-self-center font-mono text-[11.5px] font-medium text-(--a) dark:text-[color-mix(in_oklab,var(--a)_55%,white)]">
          {text}
        </span>
      )}
    </div>
  );
}
