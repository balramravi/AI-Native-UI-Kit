"use client";

import { Check, ChevronDown, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const components = [
  ["prompt-composer", "Prompt composer"],
  ["command-menu", "Command menu"],
  ["action-approval", "Action approval"],
  ["source-citations", "Source citations"],
  ["stream-control", "Stop & steer"],
  ["agent-steps", "Agent steps"],
  ["tone-mixer", "Tone mixer"],
  ["ai-badge", "AI badge"],
] as const;

/** Pick a component, get its one-line install command, copy it. */
export function InstallPicker() {
  const [slug, setSlug] = useState<string>(components[0][0]);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const command = `npx shadcn@latest add https://ai-native-ui.com/r/${slug}.json`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/[.04] p-1.5 backdrop-blur">
      <div className="flex items-center gap-1.5">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Component</span>
          <select
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="h-10 w-full cursor-pointer appearance-none rounded-xl bg-white/10 pr-9 pl-3.5 text-[13.5px] font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-(--ai-accent)"
          >
            {components.map(([value, label]) => (
              <option key={value} value={value} className="text-zinc-900">
                {label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-white/60" />
        </label>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 text-[13px] font-medium text-zinc-900 transition hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ai-accent)"
        >
          {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <code className="block px-3 pt-3 pb-2 font-mono text-[12.5px] leading-relaxed break-all text-white/75">
        <span className="text-(--ai-accent) brightness-150">$</span> {command}
      </code>
    </div>
  );
}
