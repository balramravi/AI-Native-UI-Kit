"use client";

import { Copy, Pin, Play, RotateCcw, Square } from "lucide-react";
import { useEffect, useState } from "react";
import { ActionButton } from "@/components/ui/action-button";
import { IconButton } from "@/components/ui/icon-button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SettingSwitch } from "@/components/ui/setting-switch";
import { VoiceSwitch } from "@/components/ui/voice-switch";
import { ActionApproval } from "@/components/ui/action-approval";
import { AgentSteps, type AgentStep, type StepStatus } from "@/components/ui/agent-steps";
import { AIBadge } from "@/components/ui/ai-badge";
import { AnswerSkeleton } from "@/components/ui/answer-skeleton";
import { CommandMenu } from "@/components/ui/command-menu";
import { JobToast } from "@/components/ui/job-toast";
import { ReasoningDisclosure } from "@/components/ui/reasoning-disclosure";

/** Live demos for the controls, shared by the docs pages and the home page gallery. */

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function ActionButtonDemo() {
  const [spin, setSpin] = useState(0);
  return (
    <div className="grid justify-items-center gap-3">
      <ActionButton onClick={() => wait(1400)} />
      <ActionButton
        variant="soft"
        icon={<RotateCcw key={spin} size={16} className={spin ? "animate-[spin_.7s_linear_1]" : ""} />}
        onClick={() => setSpin((n) => n + 1)}
      >
        Regenerate
      </ActionButton>
      <ActionButton variant="soft" icon={null} disabled>
        Out of credits
      </ActionButton>
    </div>
  );
}

export function IconButtonDemo() {
  return (
    <div className="flex gap-6">
      <IconButton icon={<Copy />} label="Copy" flashLabel="Copied" />
      <IconButton icon={<Pin />} label="Pin" pressedLabel="Pinned" toggle />
      <IconButton
        icon={<Square fill="currentColor" />}
        pressedIcon={<Play fill="currentColor" />}
        label="Stop"
        pressedLabel="Resume"
        toggle
        pulse
      />
    </div>
  );
}

const lengthBars: Record<string, number[]> = {
  short: [60, 35, 0, 0, 0, 0],
  balanced: [100, 90, 70, 45, 0, 0],
  detailed: [100, 95, 100, 85, 100, 60],
};

export function SegmentedControlDemo() {
  const [value, setValue] = useState("balanced");
  return (
    <SegmentedControl value={value} onValueChange={setValue}>
      <div aria-hidden="true" className="flex w-full max-w-[220px] flex-col gap-[5px]">
        {lengthBars[value].map((w, i) => (
          <i
            key={i}
            className="h-[5px] rounded-[3px] bg-[color-mix(in_oklab,var(--ai-accent,#25765b)_30%,#e4e4e7)] transition-[width,opacity] duration-400 dark:bg-[color-mix(in_oklab,var(--ai-accent,#25765b)_40%,#27272a)]"
            style={{ width: `${w}%`, opacity: w ? 1 : 0 }}
          />
        ))}
      </div>
    </SegmentedControl>
  );
}

export function SettingSwitchDemo() {
  return (
    <div className="grid w-full max-w-[320px] gap-4">
      <SettingSwitch
        label="Use my files as context"
        onDescription="The AI can read files you attach."
        offDescription="Answers use the prompt only."
        defaultChecked
      />
      <SettingSwitch
        label="Remember this chat"
        onDescription="Saved to memory for next time."
        offDescription="Forgotten when you close it."
      />
      <SettingSwitch label="Web search" description="Turned off by your admin." disabled />
    </div>
  );
}

export function VoiceSwitchDemo() {
  return (
    <div className="grid w-full max-w-[320px] gap-4">
      <VoiceSwitch />
      <SettingSwitch label="Read answers aloud" description="Needs a voice pack." disabled />
    </div>
  );
}

const PLAN = [
  { id: "read", label: "Read 48 support tickets", detail: "Found 12 about onboarding" },
  { id: "group", label: "Group them by cause", detail: "3 themes: linking, form length, value" },
  { id: "draft", label: "Draft a summary for the team", detail: "One page, with quotes" },
];

/** Runs the plan one step at a time, then offers to run it again. */
export function AgentStepsDemo() {
  const [at, setAt] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (at > PLAN.length) return;
    const t = setTimeout(() => setAt((n) => n + 1), at === 0 ? 400 : 1300);
    return () => clearTimeout(t);
  }, [at, run]);
  const steps: AgentStep[] = PLAN.map((p, i) => {
    const status: StepStatus = i < at - 1 ? "done" : i === at - 1 ? "running" : "pending";
    return { ...p, status, detail: status === "done" ? p.detail : undefined };
  });
  return (
    <div className="grid w-full max-w-[340px] gap-4">
      <AgentSteps steps={steps} />
      {at > PLAN.length && (
        <button
          type="button"
          onClick={() => {
            setAt(0);
            setRun((r) => r + 1);
          }}
          className="justify-self-start pl-[34px] text-[13px] font-medium text-(--ai-accent) hover:underline"
        >
          Run again
        </button>
      )}
    </div>
  );
}

export function ActionApprovalDemo() {
  const [key, setKey] = useState(0);
  return <ActionApproval key={key} onUndo={() => setKey((k) => k + 1)} onCancel={() => setKey((k) => k + 1)} />;
}

/** Starts a pretend background job and walks it to done. */
export function JobToastDemo() {
  const [p, setP] = useState<number | null>(null);
  const [shown, setShown] = useState(true);
  useEffect(() => {
    if (p === null || p >= 1) return;
    const t = setTimeout(() => setP((v) => Math.min(1, (v ?? 0) + 0.1)), 250);
    return () => clearTimeout(t);
  }, [p]);
  const start = () => {
    setShown(true);
    setP(0);
  };
  if (!shown || p === null)
    return (
      <button
        type="button"
        onClick={start}
        className="h-10 rounded-xl border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-700 shadow-[0_1px_2px_rgba(15,25,45,.08)] hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
      >
        Generate 4 images
      </button>
    );
  const done = p >= 1;
  return (
    <JobToast
      title={done ? "4 images ready" : "Generating 4 images"}
      status={done ? "done" : "running"}
      progress={p}
      detail={done ? "Saved to Moodboard" : `About ${Math.ceil((1 - p) * 3)} seconds left`}
      actionLabel="View"
      secondaryLabel="Undo"
      onSecondary={() => setP(null)}
      onAction={() => setShown(false)}
      onDismiss={() => setShown(false)}
    />
  );
}

/** Loops the skeleton so the stages can be seen again. */
export function AnswerSkeletonDemo() {
  const [key, setKey] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setKey((k) => k + 1), 6000);
    return () => clearTimeout(t);
  }, [key]);
  return <AnswerSkeleton key={key} />;
}

/** Thinks for a moment, then settles into the collapsed summary. */
export function ReasoningDisclosureDemo() {
  const [thinking, setThinking] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setThinking(false), 2400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="grid w-full max-w-[360px] gap-3">
      <ReasoningDisclosure thinking={thinking} defaultOpen />
      {!thinking && (
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          Start with account linking: it causes the most drop-off and is the cheapest to fix.
        </p>
      )}
    </div>
  );
}

export function AIBadgeDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2 pt-10">
      <AIBadge kind="generated" model="Claude Opus 5.5" />
      <AIBadge kind="assisted" />
      <AIBadge kind="edited" />
    </div>
  );
}

export function CommandMenuDemo() {
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="grid w-full justify-items-center gap-2">
      <CommandMenu onSelect={(i) => setLast(i.label)} onAsk={(q) => setLast(`Asked AI: ${q}`)} />
      <span aria-live="polite" className="min-h-4 text-xs text-zinc-500">
        {last ? `Ran: ${last}` : ""}
      </span>
    </div>
  );
}
