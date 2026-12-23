"use client";

import { Copy, Pin, Play, RotateCcw, Square } from "lucide-react";
import { useState } from "react";
import { ActionButton } from "@/components/ui/action-button";
import { IconButton } from "@/components/ui/icon-button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SettingSwitch } from "@/components/ui/setting-switch";
import { VoiceSwitch } from "@/components/ui/voice-switch";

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
