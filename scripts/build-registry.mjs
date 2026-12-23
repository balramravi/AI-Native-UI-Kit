// Generates shadcn-compatible registry JSON files into `public/r/`.
// Each component becomes an installable item: `npx shadcn add <url>/r/<name>.json`.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "r");
mkdirSync(outDir, { recursive: true });

/** @type {{name:string,title:string,description:string,dir:string,dependencies?:string[]}[]} */
const registry = [
  {
    name: "prompt-composer",
    title: "Prompt Composer",
    description:
      "A polished chat/prompt composer — context pill, auto-growing input, attach, research toggle, source & model selectors, mic, and send.",
    dir: "src/components/ui/prompt-composer",
    dependencies: [],
  },
  {
    name: "private-composer",
    title: "Private Composer",
    description: "A dark, compact prompt composer with a private-mode toggle.",
    dir: "src/components/ui/private-composer",
    dependencies: ["lucide-react"],
  },
  {
    name: "attachment-composer",
    title: "Attachment Composer",
    description: "A composer that shows attached files as removable chips.",
    dir: "src/components/ui/attachment-composer",
    dependencies: ["lucide-react"],
  },
  {
    name: "follow-up",
    title: "Follow-up Suggestions",
    description: "A compact follow-up input with clickable suggestion chips.",
    dir: "src/components/ui/follow-up",
    dependencies: ["lucide-react"],
  },
  {
    name: "inline-action",
    title: "Inline Action",
    description: "A block of content with a floating contextual AI action.",
    dir: "src/components/ui/inline-action",
    dependencies: ["lucide-react"],
  },
  {
    name: "response-actions",
    title: "Response Actions",
    description:
      "A change-response menu plus a feedback toolbar for AI answers.",
    dir: "src/components/ui/response-actions",
    dependencies: ["lucide-react"],
  },
  {
    name: "parameters",
    title: "Parameters",
    description:
      "A panel of sliders and a seed field for tuning generation parameters.",
    dir: "src/components/ui/parameters",
    dependencies: ["lucide-react"],
  },
  {
    name: "caveat",
    title: "Caveat",
    description: "A disclaimer banner that warns users about AI limitations.",
    dir: "src/components/ui/caveat",
    dependencies: ["lucide-react"],
  },
  {
    name: "ai-button",
    title: "AI Button",
    description: "A gradient call-to-action button for AI-powered actions.",
    dir: "src/components/ui/ai-button",
    dependencies: ["lucide-react"],
  },
  {
    name: "action-button",
    title: "Button",
    description: "A button for AI actions with idle, working and done states.",
    dir: "src/components/ui/action-button",
    dependencies: ["lucide-react"],
  },
  {
    name: "icon-button",
    title: "Icon Button",
    description: "Compact actions with a caption that confirms what happened, and a pressed state.",
    dir: "src/components/ui/icon-button",
    dependencies: [],
  },
  {
    name: "segmented-control",
    title: "Button Group",
    description: "One choice from a few, with a sliding indicator and a hint.",
    dir: "src/components/ui/segmented-control",
    dependencies: [],
  },
  {
    name: "setting-switch",
    title: "Switch",
    description: "An on/off setting whose note explains what each state means.",
    dir: "src/components/ui/setting-switch",
    dependencies: [],
  },
  {
    name: "checkbox-group",
    title: "Checkbox",
    description: "A checklist with a parent box that shows a mixed state.",
    dir: "src/components/ui/checkbox-group",
    dependencies: [],
  },
  {
    name: "radio-cards",
    title: "Radio Group",
    description: "Choose between options by what each is good at, with a level meter.",
    dir: "src/components/ui/radio-cards",
    dependencies: [],
  },
  {
    name: "tone-mixer",
    title: "Tone Mixer",
    description: "Vertical faders that shape an answer's tone, with a live sample.",
    dir: "src/components/ui/tone-mixer",
    dependencies: [],
  },
  {
    name: "range-slider",
    title: "Range Slider",
    description: "A two-thumb slider for a lower and an upper limit.",
    dir: "src/components/ui/range-slider",
    dependencies: [],
  },
  {
    name: "value-slider",
    title: "Value Slider",
    description: "One value with a live dot preview and a plain-words reading.",
    dir: "src/components/ui/value-slider",
    dependencies: [],
  },
  {
    name: "reveal-content",
    title: "Reveal",
    description: "Blurs sensitive output until the person chooses to see it.",
    dir: "src/components/ui/reveal-content",
    dependencies: ["lucide-react"],
  },
  {
    name: "voice-switch",
    title: "Voice Switch",
    description: "A voice-mode switch with a live level meter.",
    dir: "src/components/ui/voice-switch",
    dependencies: [],
  },
  {
    name: "command-menu",
    title: "Command Menu",
    description: "A searchable list of AI actions that can hand the query to the AI.",
    dir: "src/components/ui/command-menu",
    dependencies: ["lucide-react"],
  },
  {
    name: "answer-compare",
    title: "Answer Compare",
    description: "Answer drafts in tabs to compare and keep one.",
    dir: "src/components/ui/answer-compare",
    dependencies: [],
  },
  {
    name: "source-citations",
    title: "Source Citations",
    description: "Numbered citation markers that open the supporting passage.",
    dir: "src/components/ui/source-citations",
    dependencies: ["lucide-react"],
  },
  {
    name: "reasoning-disclosure",
    title: "Reasoning Disclosure",
    description: "A collapsible summary of the model's reasoning steps.",
    dir: "src/components/ui/reasoning-disclosure",
    dependencies: ["lucide-react"],
  },
  {
    name: "agent-steps",
    title: "Agent Steps",
    description: "An agent's plan with the status of each step.",
    dir: "src/components/ui/agent-steps",
    dependencies: ["lucide-react"],
  },
  {
    name: "action-approval",
    title: "Action Approval",
    description: "Review and approve the actions an AI wants to take.",
    dir: "src/components/ui/action-approval",
    dependencies: ["lucide-react"],
  },
  {
    name: "stream-control",
    title: "Stop & Steer",
    description: "Pause a streaming answer and correct its direction.",
    dir: "src/components/ui/stream-control",
    dependencies: ["lucide-react"],
  },
  {
    name: "ai-badge",
    title: "AI Badge",
    description: "A label for AI-made content with a short explanation.",
    dir: "src/components/ui/ai-badge",
    dependencies: ["lucide-react"],
  },
  {
    name: "answer-skeleton",
    title: "Answer Skeleton",
    description: "A loading placeholder that says what the model is doing.",
    dir: "src/components/ui/answer-skeleton",
    dependencies: [],
  },
  {
    name: "job-toast",
    title: "Job Toast",
    description: "A notice for background AI work with progress and actions.",
    dir: "src/components/ui/job-toast",
    dependencies: ["lucide-react"],
  },
];

const items = [];

for (const entry of registry) {
  const absDir = join(root, entry.dir);
  const files = readdirSync(absDir).sort().map((filename) => {
    const target = `components/ui/${entry.name}/${filename}`;
    return {
      path: target,
      target,
      type: "registry:component",
      content: readFileSync(join(absDir, filename), "utf8"),
    };
  });

  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: entry.name,
    type: "registry:component",
    title: entry.title,
    description: entry.description,
    dependencies: entry.dependencies ?? [],
    registryDependencies: [],
    files,
  };

  writeFileSync(join(outDir, `${entry.name}.json`), JSON.stringify(item, null, 2));
  items.push({ name: entry.name, title: entry.title, description: entry.description });
  console.log(`✓ built r/${entry.name}.json (${files.length} files)`);
}

// A registry index (shadcn registry.json shape).
const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "ai-native-ui-kit",
  homepage: "https://ai-native-ui.com",
  items,
};
writeFileSync(join(outDir, "registry.json"), JSON.stringify(index, null, 2));
console.log(`✓ built r/registry.json (${items.length} items)`);
