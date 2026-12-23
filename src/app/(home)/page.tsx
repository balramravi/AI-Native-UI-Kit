import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AccentPicker } from "@/components/home/accent-picker";
import { Gallery } from "@/components/home/gallery";
import { HeroChat } from "@/components/home/hero-chat";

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
  { n: "20", label: "live components" },
  { n: "6", label: "pattern families" },
  { n: "2", label: "Figma and React" },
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
      {/* Hero: always dark, like the Figma kit's cover */}
      <section aria-labelledby="hero-title" className="bg-[#0c1120] text-[#eef1f8]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 pt-12 pb-16 sm:px-7 lg:grid-cols-[1.15fr_.85fr] lg:pt-16 lg:pb-20">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[.14em] text-[#98a2bb] uppercase">
              Open design system · Figma + React
            </p>
            <h1
              id="hero-title"
              className="mt-[18px] text-[clamp(50px,7.2vw,106px)] leading-[.9] font-normal tracking-[-.035em] uppercase"
            >
              Design for
              <br />
              AI-native<span className="text-(--ai-accent) brightness-[1.35]">.</span>
            </h1>
            <p className="mt-6 max-w-[470px] text-base leading-relaxed text-[#98a2bb]">
              An open design system for AI products. It covers the patterns AI interfaces need that
              classic systems don&apos;t: starters, inputs, tuners, governors, trust builders and
              identifiers. Designed in Figma, built in React and Tailwind.
            </p>
            <dl className="mt-7 flex flex-wrap gap-7">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse text-[13px] text-[#98a2bb]">
                  <dt>{s.label}</dt>
                  <dd className="text-3xl tracking-tight text-[#eef1f8]">{s.n}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href="#components"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#eef1f8] px-5 text-sm font-medium text-[#0c1120]"
              >
                Try the components
              </a>
              <Link
                href="/docs"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#26304a] px-5 text-sm font-medium hover:bg-white/5"
              >
                Read the docs <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <a
                href={FIGMA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#26304a] px-5 text-sm font-medium hover:bg-white/5"
              >
                <FigmaLogo /> Figma kit
              </a>
            </div>
          </div>
          <HeroChat />
        </div>
      </section>

      {/* Components */}
      <section
        id="components"
        aria-labelledby="components-title"
        className="scroll-mt-16 bg-fd-secondary/60 pt-14 pb-24 dark:bg-fd-secondary/30"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-7">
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
        <div className="mx-auto max-w-[1240px] px-4 sm:px-7">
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

      {/* Closing line */}
      <section className="bg-[#0c1120] text-[#eef1f8]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-8 px-4 py-20 sm:px-7">
          <p className="text-[clamp(40px,6vw,80px)] leading-[.95] tracking-[-.03em] uppercase">
            Good AI products
            <br />
            keep people <span className="text-(--ai-accent) brightness-[1.35]">in control.</span>
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/docs"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#eef1f8] px-5 text-sm font-medium text-[#0c1120]"
            >
              Get started <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <a
              href="https://balramravi.com/ainative"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#26304a] px-5 text-sm font-medium hover:bg-white/5"
            >
              The case study <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
