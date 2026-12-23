"use client";

import { useEffect, useRef, useState } from "react";
import { PromptComposer } from "@/components/ui/prompt-composer";

const replies = [
  "Here's a starting point. I'd group what you asked into three themes, then check each one against real user feedback before deciding. Want me to draft the themes?",
  "Good question. A short answer first: start with the people who struggle most, measure where they drop off, and fix that step. I can outline a plan if you'd like.",
];

/** The hero's live demo: a prompt composer that streams a canned sample reply. */
export function HeroChat() {
  const [question, setQuestion] = useState<string | null>(null);
  const [answer, setAnswer] = useState("Hi! Ask me anything, or press send to try the sample question.");
  const [streaming, setStreaming] = useState(false);
  const count = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);

  const send = (text: string) => {
    if (!text.trim()) return;
    clearInterval(timer.current);
    const full = replies[count.current++ % replies.length];
    setQuestion(text);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAnswer(full);
      return;
    }
    let i = 0;
    setStreaming(true);
    setAnswer("");
    timer.current = setInterval(() => {
      i += 3;
      setAnswer(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(timer.current);
        setStreaming(false);
      }
    }, 24);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#26304a] bg-[radial-gradient(120%_120%_at_20%_0%,#141c31,#0c1120)] p-[18px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-20%] top-[-40%] h-[70%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--ai-accent)_45%,transparent),transparent)] opacity-50"
      />
      <div className="relative mb-3.5 flex justify-between text-[12.5px] text-[#98a2bb]">
        <span>Prompt composer</span>
        <span className="font-mono">01 / STARTERS</span>
      </div>
      <div aria-live="polite" className="relative mb-3 grid min-h-[120px] content-end gap-3">
        {question && (
          <div className="max-w-[80%] justify-self-end rounded-2xl rounded-br-sm border border-[#26304a] bg-[#141c31] px-3.5 py-2.5 text-sm text-[#eef1f8]">
            {question}
          </div>
        )}
        <div className="rounded-2xl bg-white px-4 py-3.5 text-sm leading-relaxed text-zinc-900">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-medium tracking-widest text-zinc-500 uppercase">
            <span className="size-[7px] rounded-full bg-(--ai-accent)" />
            Sample reply
          </div>
          <span>
            {answer}
            {streaming && <span className="animate-pulse text-(--ai-accent)">▍</span>}
          </span>
        </div>
      </div>
      <div className="relative">
        <PromptComposer
          defaultValue="How do I make onboarding easier for new users?"
          onSend={send}
          contextLabel="Add context"
        />
      </div>
      <p className="relative mt-3.5 text-xs text-[#98a2bb]">
        Type and press Enter. Replies are sample text: this demo isn&apos;t connected to a model.
      </p>
    </div>
  );
}
