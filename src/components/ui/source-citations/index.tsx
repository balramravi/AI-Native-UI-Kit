"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";

export interface CitationSource {
  title: string;
  url: string;
  /** The passage the claim rests on. */
  excerpt: string;
}

export interface SourceCitationsProps {
  /** Answer text. Write `[1]`, `[2]`… where a source supports a claim. */
  text?: string;
  /** Sources, in marker order: `[1]` is `sources[0]`. */
  sources?: CitationSource[];
  className?: string;
}

const DEFAULT_TEXT =
  "Most people who drop out of onboarding leave at the account-linking step [1]. Shortening the form to three fields raised completion by about a fifth in one study [2].";

const DEFAULT_SOURCES: CitationSource[] = [
  {
    title: "Onboarding funnel review, Q3",
    url: "https://example.com/funnel-review",
    excerpt: "62% of abandoned sessions ended on the bank-linking screen, usually within 40 seconds.",
  },
  {
    title: "Form length and completion",
    url: "https://example.com/form-study",
    excerpt: "Reducing the sign-up form from seven fields to three increased completion from 41% to 49%.",
  },
];

/**
 * An answer with numbered citation markers. Each marker opens the passage it
 * rests on, so people can check a claim without leaving the page.
 */
export function SourceCitations({
  text = DEFAULT_TEXT,
  sources = DEFAULT_SOURCES,
  className = "",
}: SourceCitationsProps) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  const parts = text.split(/(\[\d+\])/);
  const source = open !== null ? sources[open] : null;

  return (
    <div className={"[--a:var(--ai-accent,#25765b)] grid w-full max-w-[360px] gap-3 " + className}>
      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {parts.map((part, i) => {
          const m = part.match(/^\[(\d+)\]$/);
          if (!m) return <span key={i}>{part}</span>;
          const n = +m[1] - 1;
          if (!sources[n]) return null;
          const on = open === n;
          return (
            <button
              key={i}
              type="button"
              aria-expanded={on}
              aria-controls={`${id}-src`}
              aria-label={`Source ${n + 1}: ${sources[n].title}`}
              onClick={() => setOpen(on ? null : n)}
              className={
                "mx-0.5 inline-grid h-[18px] min-w-[18px] -translate-y-px place-items-center rounded-md px-1 align-middle font-mono text-[10.5px] font-medium transition-colors " +
                "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--a) " +
                (on
                  ? "bg-(--a) text-white"
                  : "bg-[color-mix(in_oklab,var(--a)_14%,transparent)] text-(--a) hover:bg-[color-mix(in_oklab,var(--a)_24%,transparent)] dark:text-[color-mix(in_oklab,var(--a)_55%,white)]")
              }
            >
              {n + 1}
            </button>
          );
        })}
      </p>
      <div id={`${id}-src`} aria-live="polite">
        {source ? (
          <figure className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-800/50">
            <blockquote className="border-l-2 border-(--a) pl-3 text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {source.excerpt}
            </blockquote>
            <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-xs">
              <span className="truncate text-zinc-500">
                <b className="font-medium text-zinc-800 dark:text-zinc-200">{source.title}</b> ·{" "}
                {new URL(source.url).hostname}
              </span>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-(--a) hover:underline dark:text-[color-mix(in_oklab,var(--a)_55%,white)]"
              >
                Open <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        ) : (
          <p className="text-xs text-zinc-500">
            {sources.length} sources · select a number to see the passage
          </p>
        )}
      </div>
    </div>
  );
}
