"use client";

import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { ComposerDemo } from "@/components/composer-demo";
import {
  ActionApprovalDemo,
  AgentStepsDemo,
  AIBadgeDemo,
  AnswerSkeletonDemo,
  CommandMenuDemo,
  JobToastDemo,
  ReasoningDisclosureDemo,
  ActionButtonDemo,
  IconButtonDemo,
  SegmentedControlDemo,
  SettingSwitchDemo,
  VoiceSwitchDemo,
} from "@/components/demos";
import { AIButton } from "@/components/ui/ai-button";
import { AnswerCompare } from "@/components/ui/answer-compare";
import { SourceCitations } from "@/components/ui/source-citations";
import { StreamControl } from "@/components/ui/stream-control";
import { AttachmentComposer } from "@/components/ui/attachment-composer";
import { Caveat } from "@/components/ui/caveat";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import { FollowUp } from "@/components/ui/follow-up";
import { InlineAction } from "@/components/ui/inline-action";
import { Parameters } from "@/components/ui/parameters";
import { PrivateComposer } from "@/components/ui/private-composer";
import { RadioCards } from "@/components/ui/radio-cards";
import { RangeSlider } from "@/components/ui/range-slider";
import { ResponseActions } from "@/components/ui/response-actions";
import { RevealContent } from "@/components/ui/reveal-content";
import { ToneMixer } from "@/components/ui/tone-mixer";
import { ValueSlider } from "@/components/ui/value-slider";

type Family = "Controls" | "Starters" | "Inputs" | "Tuners" | "Governors" | "Trust builders" | "Identifiers";

interface Item {
  slug: string;
  name: string;
  family: Family;
  desc: string;
  hint: string;
  keywords: string;
  demo: ReactNode;
  isNew?: boolean;
}

const items: Item[] = [
  { slug: "action-button", name: "Button", family: "Controls", isNew: true, desc: "Primary, soft and disabled, with a working and a done state for AI actions.", hint: "Press Generate to see each state", keywords: "button generate primary loading", demo: <ActionButtonDemo /> },
  { slug: "icon-button", name: "Icon button", family: "Controls", isNew: true, desc: "Compact actions with a visible label and a clear pressed state.", hint: "Each button says what it did", keywords: "icon button copy pin stop toggle", demo: <IconButtonDemo /> },
  { slug: "segmented-control", name: "Button group", family: "Controls", isNew: true, desc: "One choice from a few, with a sliding indicator that shows the result.", hint: "Use arrow keys or click", keywords: "button group segmented response length", demo: <SegmentedControlDemo /> },
  { slug: "setting-switch", name: "Switch", family: "Controls", isNew: true, desc: "On and off settings that explain what each state means for your data.", hint: "The note under each one changes", keywords: "switch toggle memory context", demo: <SettingSwitchDemo /> },
  { slug: "checkbox-group", name: "Checkbox", family: "Controls", isNew: true, desc: "Pick what the AI may search, with a mixed state for the group.", hint: "Try the top box", keywords: "checkbox sources indeterminate", demo: <CheckboxGroup /> },
  { slug: "radio-cards", name: "Radio group", family: "Controls", isNew: true, desc: "Choose a model by what it's good at, not by its name.", hint: "Bars show relative speed", keywords: "radio model choice speed", demo: <RadioCards /> },
  { slug: "tone-mixer", name: "Tone mixer", family: "Controls", isNew: true, desc: "Three faders shape how an answer sounds, with a live sample.", hint: "The sentence rewrites as you move", keywords: "fader mixer tone vertical sliders", demo: <ToneMixer /> },
  { slug: "range-slider", name: "Range slider", family: "Controls", isNew: true, desc: "Set a lower and upper limit in one control.", hint: "Drag either end", keywords: "range slider interval answer length two thumbs", demo: <RangeSlider /> },
  { slug: "value-slider", name: "Value slider", family: "Controls", isNew: true, desc: "One value with a live preview of what it changes.", hint: "Higher spreads the ideas out", keywords: "slider creativity temperature preview dots", demo: <ValueSlider /> },
  { slug: "reveal-content", name: "Reveal", family: "Controls", isNew: true, desc: "Sensitive output stays hidden until the person chooses to see it.", hint: "Reveal it, then hide it again", keywords: "reveal blur sensitive content safety", demo: <RevealContent /> },
  { slug: "voice-switch", name: "Voice switch", family: "Controls", isNew: true, desc: "A switch that shows the mic is live, so no one talks to a dead button.", hint: "Turn it on to see the meter", keywords: "voice mode switch microphone meter", demo: <VoiceSwitchDemo /> },
  { slug: "answer-skeleton", name: "Answer skeleton", family: "Controls", isNew: true, desc: "A loading placeholder that says what the model is doing.", hint: "Stages change as it loads", keywords: "skeleton loading placeholder shimmer", demo: <AnswerSkeletonDemo /> },
  { slug: "job-toast", name: "Job toast", family: "Controls", isNew: true, desc: "A notice for background AI work with progress and actions.", hint: "Start a job", keywords: "toast notification background progress", demo: <JobToastDemo /> },
  { slug: "prompt-composer", name: "Prompt composer", family: "Starters", desc: "Chat input with context, attach, research, sources, voice and send.", hint: "Type and press Enter", keywords: "prompt composer chat input", demo: <ComposerDemo /> },
  { slug: "private-composer", name: "Private composer", family: "Trust builders", desc: "A compact dark composer with a private mode that keeps chats out of memory.", hint: "Turn on private mode", keywords: "private composer incognito", demo: <PrivateComposer source="Web" /> },
  { slug: "attachment-composer", name: "Attachment composer", family: "Tuners", desc: "Attached files show as chips, so people see exactly what the AI will read.", hint: "Add and remove files", keywords: "attachment composer files upload", demo: <AttachmentComposer /> },
  { slug: "follow-up", name: "Follow-up suggestions", family: "Starters", desc: "Suggestion chips solve the blank prompt and keep the conversation moving.", hint: "Tap a suggestion", keywords: "follow up suggestions chips", demo: <FollowUp /> },
  { slug: "inline-action", name: "Inline action", family: "Inputs", desc: "Ask AI about what's already on the page, right where it is.", hint: "Improve the highlighted text", keywords: "inline action improve writing", demo: <InlineAction>Our team met to review the launch. We think the onboarding is confusing, and people don&apos;t finish it, so we want to fix it next sprint.</InlineAction> },
  { slug: "response-actions", name: "Response actions", family: "Inputs", desc: "Change an answer or give feedback without retyping the prompt.", hint: "Pick an action, rate it", keywords: "response actions regenerate feedback", demo: <ResponseActions /> },
  { slug: "parameters", name: "Parameters", family: "Tuners", desc: "Constraints people can set before they generate, in plain words.", hint: "Drag the sliders", keywords: "parameters sliders seed", demo: <Parameters /> },
  { slug: "caveat", name: "Caveat", family: "Trust builders", desc: "An honest note about what the model can get wrong.", hint: "Read it before you trust it", keywords: "caveat disclaimer warning", demo: <Caveat learnMoreHref="/docs/components/caveat" /> },
  { slug: "ai-button", name: "AI button", family: "Identifiers", desc: "A distinct call to action that tells people this step uses AI.", hint: "Click it", keywords: "ai button gradient cta", demo: <AIButton /> },
  { slug: "command-menu", name: "Command menu", family: "Inputs", isNew: true, desc: "A searchable list of AI actions that can hand the query to the AI.", hint: "Type, then use arrow keys", keywords: "command palette search cmdk actions", demo: <CommandMenuDemo /> },
  { slug: "answer-compare", name: "Answer compare", family: "Inputs", isNew: true, desc: "Answer drafts in tabs to compare and keep one.", hint: "Switch drafts, keep one", keywords: "compare drafts versions branch regenerate", demo: <AnswerCompare /> },
  { slug: "source-citations", name: "Source citations", family: "Trust builders", isNew: true, desc: "Numbered citation markers that open the supporting passage.", hint: "Select a number", keywords: "citations sources evidence references", demo: <SourceCitations /> },
  { slug: "reasoning-disclosure", name: "Reasoning disclosure", family: "Trust builders", isNew: true, desc: "A collapsible summary of the model's reasoning steps.", hint: "Open the steps", keywords: "reasoning thinking chain of thought accordion", demo: <ReasoningDisclosureDemo /> },
  { slug: "agent-steps", name: "Agent steps", family: "Governors", isNew: true, desc: "An agent's plan with the status of each step.", hint: "Watch the plan run", keywords: "agent plan steps progress", demo: <AgentStepsDemo /> },
  { slug: "action-approval", name: "Action approval", family: "Governors", isNew: true, desc: "Review and approve the actions an AI wants to take.", hint: "Untick, then approve", keywords: "approval human in the loop review confirm", demo: <ActionApprovalDemo /> },
  { slug: "stream-control", name: "Stop & steer", family: "Governors", isNew: true, desc: "Pause a streaming answer and correct its direction.", hint: "Pause it mid-answer", keywords: "stop pause steer interrupt stream", demo: <StreamControl /> },
  { slug: "ai-badge", name: "AI badge", family: "Identifiers", isNew: true, desc: "A label for AI-made content with a short explanation.", hint: "Hover or focus a badge", keywords: "badge label generated disclosure", demo: <AIBadgeDemo /> },
];

const families = ["All", ...new Set(items.map((i) => i.family))] as const;

/** Every component, live, with family filters and a search box. */
export function Gallery() {
  const [family, setFamily] = useState<string>("All");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (family === "All" || i.family === family) &&
        (!q || `${i.keywords} ${i.name}`.toLowerCase().includes(q)),
    );
  }, [family, query]);

  return (
    <>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter by pattern family"
          className="flex max-w-full flex-wrap gap-1.5 rounded-2xl bg-fd-secondary p-1.5"
        >
          {families.map((f) => {
            const n = f === "All" ? items.length : items.filter((i) => i.family === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={family === f}
                onClick={() => setFamily(f)}
                className={
                  "h-9 rounded-[11px] px-3.5 text-[13.5px] transition-colors " +
                  (family === f
                    ? "bg-(--ai-accent) text-white"
                    : "text-fd-muted-foreground hover:text-fd-foreground")
                }
              >
                {f === "All" ? "All components" : f}
                <sup className="ml-1 font-mono text-[10px]">{n}</sup>
              </button>
            );
          })}
        </div>
        <label className="flex h-11 w-full items-center gap-2 rounded-full border border-fd-border bg-fd-card px-4 sm:w-64">
          <Search className="size-4 text-fd-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Find a component</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a component"
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
      </div>

      <div className="mt-8 grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item) => {
          const n = items.indexOf(item) + 1;
          const href = `/docs/components/${item.slug}`;
          return (
            <article key={item.slug} className="flex min-w-0 flex-col">
              <div className="flex min-h-[380px] flex-1 flex-col rounded-[22px] border border-fd-border bg-fd-card p-3.5">
                <div className="flex items-center justify-between font-mono text-[11px] font-medium tracking-widest text-fd-muted-foreground uppercase">
                  <span>
                    {String(n).padStart(2, "0")} / {item.family}
                  </span>
                  {item.isNew && (
                    <span className="rounded-md bg-[color-mix(in_oklab,var(--ai-accent)_14%,transparent)] px-2 py-1 text-[10px] text-(--ai-accent)">
                      New
                    </span>
                  )}
                </div>
                <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-1.5 py-5 [&>*]:max-w-[340px]">{item.demo}</div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-fd-muted-foreground">{item.hint}</span>
                  <Link
                    href={href}
                    aria-label={`${item.name} docs`}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[9px] bg-(--ai-accent) px-3 text-[12.5px] font-medium text-white transition hover:brightness-110"
                  >
                    Docs <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <h3 className="mx-1 mt-3 text-xl">
                <Link href={href} className="hover:underline">
                  {item.name}
                </Link>
              </h3>
            </article>
          );
        })}
      </div>
      {shown.length === 0 && (
        <p className="mt-8 text-sm text-fd-muted-foreground">No component matches that search.</p>
      )}
    </>
  );
}
