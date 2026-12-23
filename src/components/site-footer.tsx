import Link from "next/link";
import { ArrowRight, ArrowUpRight, Coffee } from "lucide-react";
import { InstallPicker } from "@/components/home/install-picker";
import { Logo } from "@/components/logo";
import { serif } from "@/lib/fonts";
import { gitConfig } from "@/lib/shared";

const github = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

const columns = [
  {
    title: "Library",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "All components", href: "/#components" },
      { label: "Pattern families", href: "/#patterns" },
      { label: "Figma kit", href: "https://www.figma.com/community/file/1663731134425845282/ai-native-ui-kit" },
    ],
  },
  {
    title: "Popular",
    links: [
      { label: "Prompt composer", href: "/docs/components/prompt-composer" },
      { label: "Command menu", href: "/docs/components/command-menu" },
      { label: "Action approval", href: "/docs/components/action-approval" },
      { label: "Source citations", href: "/docs/components/source-citations" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: github },
      { label: "The case study", href: "https://balramravi.com/ainative" },
      { label: "Projects", href: "/projects/" },
      { label: "Balram Ravi", href: "https://balramravi.com" },
    ],
  },
];

const external = (href: string) => href.startsWith("http");

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden pt-6">
      {/* Closing card */}
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="relative overflow-hidden rounded-[32px] border border-transparent bg-[#0c1017] dark:border-white/10 px-6 py-14 text-white sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1/2 left-1/2 h-[140%] w-[80%] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--ai-accent)_40%,transparent),transparent)] opacity-40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,.07)_1px,transparent_1.4px)] bg-[length:18px_18px] [mask-image:linear-gradient(180deg,transparent,#000_40%,#000)]"
          />
          <div className="relative grid items-end gap-10 lg:grid-cols-[1.15fr_.85fr]">
            <div className="flex flex-col items-start gap-8">
              <p className="text-[clamp(36px,5vw,68px)] leading-[1] font-medium tracking-[-.04em]">
                Good AI products keep
                <br />
                people{" "}
                <em className={serif.className + " font-normal tracking-[-.02em] text-(--ai-accent) brightness-150"}>
                  in control.
                </em>
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/docs"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-zinc-900 transition hover:bg-white/90"
                >
                  Get started <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium transition hover:bg-white/5"
                >
                  Star on GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3">
              <span className="font-mono text-[11px] tracking-[.14em] text-white/50 uppercase">
                Add one in a single line
              </span>
              <InstallPicker />
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 pt-16 pb-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Link href="/" className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <Logo className="size-7" />
            AI Native UI Kit
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-fd-muted-foreground">
            An open design system for AI products. Free to use, and the code is yours.
          </p>
          <a
            href="https://buymeacoffee.com/balram93"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-fd-border px-3.5 py-1.5 text-[13px] text-fd-muted-foreground transition-colors hover:border-[#e5c100] hover:text-fd-foreground"
          >
            <Coffee className="size-3.5 text-[#d4a700]" aria-hidden="true" />
            Buy me a coffee
          </a>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-[11px] font-medium tracking-[.14em] text-fd-muted-foreground uppercase">
              {col.title}
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  {external(l.href) ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm text-fd-foreground/80 transition-colors hover:text-fd-foreground"
                    >
                      {l.label}
                      <ArrowUpRight
                        className="size-3 opacity-0 transition-opacity group-hover:opacity-60"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link href={l.href} className="text-sm text-fd-foreground/80 transition-colors hover:text-fd-foreground">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-t border-fd-border px-4 py-6 text-[13px] text-fd-muted-foreground">
        <span>© {year} Balram Ravi. All rights reserved.</span>
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-(--ai-accent)" aria-hidden="true" />
          30 live components · Figma + React
        </span>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <div aria-hidden="true" className="pointer-events-none mx-auto -mb-[3vw] max-w-[1400px] px-4 select-none">
        <p
          className={
            serif.className +
            " bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-fd-foreground)_14%,transparent),transparent_85%)] bg-clip-text text-center text-[clamp(80px,19vw,280px)] leading-[.8] tracking-[-.03em] text-transparent italic"
          }
        >
          AI-native
        </p>
      </div>
    </footer>
  );
}
