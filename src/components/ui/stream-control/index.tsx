"use client";

import { ArrowUp, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface StreamControlProps {
  /** The full answer to stream. In a real app, pass the text received so far and `streaming`. */
  text?: string;
  /** Characters revealed per tick in the built-in demo stream. */
  speed?: number;
  /** Fires when the person pauses and sends a correction. */
  onSteer?: (note: string) => void;
  /** Fires on pause and resume. */
  onPausedChange?: (paused: boolean) => void;
  className?: string;
}

const DEFAULT_TEXT =
  "To make onboarding easier, start by cutting the sign-up form to the three fields you really need. Then let people explore before they link an account, and show one clear next step on every screen. Finally, follow up with a short check-in email on day two.";

/**
 * Stop an answer mid-stream and steer it, instead of waiting for the end and
 * starting over. The note is sent with the partial answer.
 */
export function StreamControl({
  text = DEFAULT_TEXT,
  speed = 2,
  onSteer,
  onPausedChange,
  className = "",
}: StreamControlProps) {
  const [shown, setShown] = useState(0);
  const [paused, setPaused] = useState(false);
  const [note, setNote] = useState("");
  const [steered, setSteered] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const done = shown >= text.length;

  useEffect(() => {
    if (paused || done) return;
    const t = setTimeout(() => setShown((n) => Math.min(text.length, n + speed)), 28);
    return () => clearTimeout(t);
  }, [paused, done, shown, speed, text.length]);

  const setPause = (p: boolean) => {
    setPaused(p);
    onPausedChange?.(p);
    if (p) setTimeout(() => input.current?.focus(), 0);
  };

  const steer = () => {
    if (!note.trim()) return;
    onSteer?.(note.trim());
    setSteered(note.trim());
    setNote("");
    setPause(false);
  };

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[360px] gap-3 " + className}>
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
        {steered && (
          <span className="mb-2 block font-mono text-[10.5px] tracking-widest text-(--a) uppercase dark:text-[color-mix(in_oklab,var(--a)_55%,white)]">
            Steered: {steered}
          </span>
        )}
        <span aria-live={done || paused ? "polite" : "off"}>{text.slice(0, shown)}</span>
        {!done && !paused && <span aria-hidden="true" className="animate-pulse text-(--a)">▍</span>}
        {paused && <span className="ml-1 text-xs text-zinc-500 dark:text-zinc-400">(paused)</span>}
      </div>

      {paused ? (
        <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white py-1 pr-1 pl-4 dark:border-zinc-800 dark:bg-zinc-900">
          <input
            ref={input}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && steer()}
            placeholder="Steer it: shorter, focus on cost…"
            aria-label="Correction for the answer"
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-zinc-400"
          />
          <button
            type="button"
            onClick={() => setPause(false)}
            aria-label="Resume without changes"
            className="grid size-8 shrink-0 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <Play size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={steer}
            disabled={!note.trim()}
            aria-label="Send correction"
            className="grid size-8 shrink-0 place-items-center rounded-full bg-(--a) text-white disabled:opacity-40"
          >
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>{done ? "Answer complete" : "Writing…"}</span>
          {done ? (
            <button
              type="button"
              onClick={() => {
                setShown(0);
                setSteered(null);
              }}
              className="font-medium text-(--a) hover:underline dark:text-[color-mix(in_oklab,var(--a)_55%,white)]"
            >
              Replay
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPause(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-zinc-200 px-3 font-medium text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Pause size={13} aria-hidden="true" /> Pause & steer
            </button>
          )}
        </div>
      )}
    </div>
  );
}
