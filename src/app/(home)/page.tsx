import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AccentPicker } from "@/components/home/accent-picker";
import { Gallery } from "@/components/home/gallery";
import { PatternLoop } from "@/components/home/pattern-loop";
import { serif } from "@/lib/fonts";

const FIGMA_URL = "https://www.figma.com/community/file/1663731134425845282/ai-native-ui-kit";

function FigmaLogo() {
  return (
    <svg viewBox="0 0 200 300" height="16" aria-hidden="true">
      <path fill="#0acf83" d="M50 300c27.6 0 50-22.4 50-50v-50H50c-27.6 0-50 22.4-50 50s22.4 50 50 50z" />
      <path fill="#a259ff" d="M0 150c0-27.6 22.4-50 50-50h50v100H50c-27.6 0-50-22.4-50-50z" />
      <path fill="#f24e1e" d="M0 50C0 22.4 22.4 0 50 0h50v100H50C22.4 100 0 77.6 0 50z" />
      <path fill="#ff7262" d="M100 0h50c27.6 0 50 22.4 50 50s-22.4 50-50 50h-50V0z" />
      <path fill="#1abcfe" d="M200 150c0 27.6-22.4 50-50 50s-50-22.4-50-50 22.4-50 50-50 50 22.4 50 50z" />
    </svg>
  );
}

const stats = [
  { n: "30", label: "live components" },
  { n: "6", label: "pattern families" },
  { n: "Figma", label: "+ React" },
];

const families = [
  {
    name: "Starters",
    summary: "Help people write their first prompt.",
    items: [
      ["Initial CTA", "A large, open input that invites the first interaction."],
      ["Follow up", "Asks for more detail when a prompt isn't clear enough."],
      ["Suggestions", "Clues for how to prompt, so no one faces a blank box."],
      ["Nudges", "Point out AI actions people can take, especially when they're new."],
      ["Example gallery", "Sample generations, prompts and parameters to inspire."],
    ],
  },
  {
    name: "Inputs",
    summary: "Actions people can direct the AI to do.",
    items: [
      ["Inline action", "Ask about something already on the page."],
      ["Regenerate", "Get a new answer to the same prompt."],
      ["Auto-fill", "Apply one prompt to many fields at once."],
    ],
  },
  {
    name: "Tuners",
    summary: "Refine the prompt with context and settings.",
    items: [
      ["Attachments", "Give the AI a specific reference to anchor its answer."],
      ["Parameters", "Constraints the AI should follow when it generates."],
    ],
  },
  {
    name: "Governors",
    summary: "Keep a human in the loop.",
    items: [
      ["Sample response", "Confirm intent before a complicated prompt runs."],
      ["Action plan", "Show the steps the AI will take before it acts."],
      ["Cost estimates", "Show the cost of an action up front."],
    ],
  },
  {
    name: "Trust builders",
    summary: "Give people reasons to trust the results.",
    items: [
      ["Caveat", "Explain the model's limits and risks."],
      ["Consent", "Only capture data with people's knowledge and permission."],
      ["Data ownership", "Control how the model remembers and uses your data."],
      ["Incognito mode", "Use the AI outside of its memory."],
    ],
  },
  {
    name: "Identifiers",
    summary: "Make AI features recognisable.",
    items: [
      ["Colour", "Visual cues that mark AI features and content."],
      ["Iconography", "Icons for AI-powered actions across the interface."],
    ],
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero: headline, then the pattern loop running live components */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--ai-accent)_14%,transparent),transparent)]"
        />
        <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-4 pt-16 pb-14 text-center sm:pt-24">
          <a
            href="#components"
            className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card/80 py-1 pr-3 pl-1 text-[13px] text-fd-muted-foreground backdrop-blur hover:text-fd-foreground"
          >
            <span className="rounded-full bg-(--ai-accent) px-2 py-0.5 text-[11px] font-medium text-white">New</span>
            10 AI patterns, from citations to approvals
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
          <h1
            id="hero-title"
            className="mt-7 max-w-[980px] text-[clamp(44px,7vw,92px)] leading-[.98] font-medium tracking-[-.04em] text-balance"
          >
            Design for{" "}
            <em className={serif.className + " font-normal tracking-[-.02em] italic whitespace-nowrap text-(--ai-accent)"}>
              AI-native
            </em>{" "}
            interfaces
          </h1>
          <p className="mt-6 max-w-[580px] text-[17px] leading-relaxed text-fd-muted-foreground">
            An open design system for the moments classic UI kits miss: prompting, steering,
            reviewing and trusting what an AI does. Designed in Figma, built in React and Tailwind.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            <a
              href="#components"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-fd-foreground px-5 text-sm font-medium text-fd-background transition hover:opacity-90"
            >
              Try the components
            </a>
            <Link
              href="/docs"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-fd-border bg-fd-card px-5 text-sm font-medium hover:bg-fd-accent"
            >
              Read the docs <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <a
              href={FIGMA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-fd-border bg-fd-card px-5 text-sm font-medium hover:bg-fd-accent"
            >
              <FigmaLogo /> Figma kit
            </a>
          </div>
          <dl className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[13px] text-fd-muted-foreground">
            {stats.map((s) => (
              <div key={s.label} className="flex gap-1.5">
                <dd className="font-medium text-fd-foreground">{s.n}</dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <div className="mt-12 w-full text-left">
            <PatternLoop />
          </div>
        </div>
      </section>

      {/* Components */}
      <section
        id="components"
        aria-labelledby="components-title"
        className="scroll-mt-16 bg-white pt-14 pb-24 dark:bg-fd-background"
      >
        <div className="mx-auto max-w-[1400px] px-4">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 id="components-title" className="text-4xl tracking-tight">
                Components
              </h2>
              <p className="mt-2 max-w-[540px] text-[15px] text-fd-muted-foreground">
                Every card is live: click, type and drag them. Each one links to its docs, with
                install, usage and props.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-fd-border bg-fd-card px-4 py-2.5">
              <span className="text-[13px] text-fd-muted-foreground">Accent</span>
              <AccentPicker />
            </div>
          </div>
          <Gallery />
        </div>
      </section>

      {/* Pattern families */}
      <section id="patterns" aria-labelledby="patterns-title" className="py-20">
        <div className="mx-auto max-w-[1400px] px-4">
          <h2 id="patterns-title" className="text-4xl tracking-tight">
            Pattern families
          </h2>
          <p className="mt-2 max-w-[560px] text-[15px] text-fd-muted-foreground">
            The Figma kit is organised by what each pattern does for the person using the AI.
          </p>
          <div className="mt-9">
            {families.map((f, i) => (
              <div
                key={f.name}
                className="grid gap-2.5 border-t border-fd-border py-6 md:grid-cols-[70px_260px_1fr] md:gap-6"
              >
                <span className="pt-1.5 font-mono text-xs font-medium text-(--ai-accent)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[26px] leading-tight">{f.name}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-normal text-fd-muted-foreground">{f.summary}</p>
                </div>
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {f.items.map(([name, desc]) => (
                    <li key={name} className="text-sm leading-normal text-fd-muted-foreground">
                      <b className="block font-medium text-fd-foreground">{name}</b>
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
