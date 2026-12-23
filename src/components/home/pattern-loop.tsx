"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ActionApprovalDemo, AIBadgeDemo, CommandMenuDemo } from "@/components/demos";
import { FollowUp } from "@/components/ui/follow-up";
import { SourceCitations } from "@/components/ui/source-citations";
import { ToneMixer } from "@/components/ui/tone-mixer";

interface Stop {
  family: string;
  job: string;
  component: string;
  slug: string;
  demo: ReactNode;
}

// Clockwise: three stops along the top edge, then three along the bottom.
const stops: Stop[] = [
  { family: "Starters", job: "Get past the blank prompt", component: "Follow-up suggestions", slug: "follow-up", demo: <FollowUp /> },
  { family: "Inputs", job: "Tell the AI what to do", component: "Command menu", slug: "command-menu", demo: <CommandMenuDemo /> },
  { family: "Tuners", job: "Shape the answer", component: "Tone mixer", slug: "tone-mixer", demo: <ToneMixer /> },
  { family: "Governors", job: "Stay in the loop", component: "Action approval", slug: "action-approval", demo: <ActionApprovalDemo /> },
  { family: "Trust builders", job: "Check the work", component: "Source citations", slug: "source-citations", demo: <SourceCitations /> },
  { family: "Identifiers", job: "Know what's AI", component: "AI badge", slug: "ai-badge", demo: <AIBadgeDemo /> },
];

const INSET = 26; // distance from the stage edge to the track
const R = 40; // corner radius of the track
const DWELL = 5200; // ms at each stop
const TRAIL = 180; // px of glowing trail behind the comet

/** Length along the track to each stop, for a rounded rect starting at the top-left. */
function geometry(w: number, h: number) {
  const top = w - 2 * INSET - 2 * R;
  const side = h - 2 * INSET - 2 * R;
  const arc = (Math.PI * R) / 2;
  const total = 2 * top + 2 * side + 4 * arc;
  const xs = [0.2, 0.5, 0.8];
  const points = [
    ...xs.map((f) => ({ x: w * f, y: INSET })),
    ...[...xs].reverse().map((f) => ({ x: w * f, y: h - INSET })),
  ];
  const lengths = [
    ...xs.map((f) => w * f - INSET - R),
    ...[...xs].reverse().map((f) => top + arc + side + arc + (w - INSET - R - w * f)),
  ];
  const d =
    `M ${INSET + R} ${INSET} H ${w - INSET - R} A ${R} ${R} 0 0 1 ${w - INSET} ${INSET + R} ` +
    `V ${h - INSET - R} A ${R} ${R} 0 0 1 ${w - INSET - R} ${h - INSET} H ${INSET + R} ` +
    `A ${R} ${R} 0 0 1 ${INSET} ${h - INSET - R} V ${INSET + R} A ${R} ${R} 0 0 1 ${INSET + R} ${INSET} Z`;
  return { d, total, points, lengths };
}

/**
 * The hero's interactive piece: a track around a live demo, with one stop per
 * pattern family. A comet travels between stops and the demo swaps as it
 * arrives. Click a stop to jump there; hovering or focusing the stage pauses it.
 */
export function PatternLoop() {
  const stage = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const comet = useRef<SVGCircleElement>(null);
  const head = useRef<SVGCircleElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const pos = useRef(0); // current length along the track
  const mouse = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
    return () => ro.disconnect();
  }, []);

  const geo = size.w ? geometry(size.w, size.h) : null;

  // Advance to the next stop on a timer.
  useEffect(() => {
    if (paused || still) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % stops.length), DWELL);
    return () => clearTimeout(t);
  }, [active, paused, still]);

  // Glide the comet forward along the track to the active stop.
  useEffect(() => {
    if (!geo || !path.current) return;
    const target = geo.lengths[active];
    const p = path.current;
    let raf = 0;
    const draw = (len: number) => {
      const pt = p.getPointAtLength(((len % geo.total) + geo.total) % geo.total);
      for (const c of [comet.current, head.current]) {
        c?.setAttribute("cx", String(pt.x));
        c?.setAttribute("cy", String(pt.y));
      }
      if (trail.current) {
        const end = ((len % geo.total) + geo.total) % geo.total;
        const seg = Math.min(TRAIL, end);
        trail.current.style.strokeDasharray = `${seg} ${geo.total}`;
        trail.current.style.strokeDashoffset = String(-(end - seg));
        trail.current.style.opacity = seg > 1 ? "1" : "0";
      }
    };
    if (still) {
      pos.current = target;
      draw(target);
      return;
    }
    const from = pos.current;
    let dist = (target - (from % geo.total) + geo.total) % geo.total;
    if (dist < 1) dist = 0;
    const start = performance.now();
    const dur = Math.min(1400, 500 + dist * 0.9);
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      pos.current = from + dist * e;
      draw(pos.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // geo changes with size; its identity is rebuilt each render, so key on the numbers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, size.w, size.h, still]);

  const onMove = useCallback((e: PointerEvent) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r || !mouse.current) return;
    mouse.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    mouse.current.style.setProperty("--my", `${e.clientY - r.top}px`);
    mouse.current.style.opacity = "1";
  }, []);

  const s = stops[active];

  return (
    <div className="w-full">
      {/* Small screens: the stops become a row of tabs above the demo. */}
      <div role="tablist" aria-label="Pattern families" className="mb-3 flex gap-1.5 overflow-x-auto pb-1 md:hidden">
        {stops.map((st, i) => (
          <button
            key={st.family}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={
              "shrink-0 rounded-full border px-3 py-1.5 text-[13px] " +
              (i === active
                ? "border-transparent bg-(--ai-accent) text-white"
                : "border-fd-border bg-fd-card text-fd-muted-foreground")
            }
          >
            {st.family}
          </button>
        ))}
      </div>

      <div
        ref={stage}
        onPointerMove={onMove}
        onPointerLeave={() => {
          if (mouse.current) mouse.current.style.opacity = "0";
          setPaused(false);
        }}
        onPointerEnter={() => setPaused(true)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
        }}
        className="relative h-[560px] overflow-hidden rounded-[32px] border border-fd-border bg-[linear-gradient(180deg,#fbfaf7,#f3f1ea)] md:h-[520px] dark:bg-[linear-gradient(180deg,#14161c,#0e1015)]"
      >
        {/* Dot field, brighter near the cursor */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle,rgba(24,24,27,.13)_1px,transparent_1.4px)] bg-[length:18px_18px] dark:bg-[radial-gradient(circle,rgba(255,255,255,.09)_1px,transparent_1.4px)]"
        />
        <div
          ref={mouse}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 motion-reduce:hidden"
          style={{
            background:
              "radial-gradient(circle, var(--ai-accent) 1.2px, transparent 1.6px) 0 0 / 18px 18px",
            WebkitMaskImage: "radial-gradient(220px circle at var(--mx) var(--my), #000, transparent 70%)",
            maskImage: "radial-gradient(220px circle at var(--mx) var(--my), #000, transparent 70%)",
          }}
        />

        {/* Track, trail and comet */}
        {geo && (
          <svg aria-hidden="true" className="absolute inset-0 hidden md:block" width={size.w} height={size.h}>
            <defs>
              <filter id="comet-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>
            <path ref={path} d={geo.d} fill="none" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" strokeDasharray="2 6" />
            <path ref={trail} d={geo.d} fill="none" stroke="var(--ai-accent)" strokeWidth="2.5" strokeLinecap="round" />
            <circle ref={comet} r="9" fill="var(--ai-accent)" opacity=".35" filter="url(#comet-glow)" />
            <circle ref={head} r="5" fill="var(--ai-accent)" stroke="var(--color-fd-card)" strokeWidth="2" />
          </svg>
        )}

        {/* Stops */}
        {geo && (
          <div role="tablist" aria-label="Pattern families" className="hidden md:block">
            {stops.map((st, i) => {
              const p = geo.points[i];
              const on = i === active;
              return (
                <button
                  key={st.family}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="pattern-loop-panel"
                  onClick={() => setActive(i)}
                  style={{ left: p.x, top: p.y }}
                  className={
                    "absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-all duration-300 " +
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ai-accent) " +
                    (on
                      ? "scale-105 border-transparent bg-(--ai-accent) text-white shadow-[0_8px_24px_-8px_var(--ai-accent)]"
                      : "border-fd-border bg-fd-card text-fd-muted-foreground hover:text-fd-foreground")
                  }
                >
                  <span className={"font-mono text-[10.5px] " + (on ? "text-white/70" : "text-fd-muted-foreground/70")}>
                    0{i + 1}
                  </span>
                  {st.family}
                </button>
              );
            })}
          </div>
        )}

        {/* Live demo */}
        <div
          id="pattern-loop-panel"
          role="tabpanel"
          aria-live="polite"
          className="absolute inset-x-4 top-6 bottom-6 flex flex-col items-center justify-center md:inset-x-[12%] md:top-[72px] md:bottom-[72px]"
        >
          <div key={active} className="flex w-full flex-col items-center animate-[loop-in_.5s_cubic-bezier(.2,.8,.2,1)] motion-reduce:animate-none">
            <p className="mb-1 font-mono text-[11px] tracking-[.14em] text-fd-muted-foreground uppercase">
              {s.family} · {s.job}
            </p>
            <Link
              href={`/docs/components/${s.slug}`}
              className="mb-5 inline-flex items-center gap-1 text-[15px] font-medium hover:underline"
            >
              {s.component} <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <div className="grid w-full grid-cols-[minmax(0,1fr)] place-items-center">{s.demo}</div>
          </div>
        </div>

        <p className="pointer-events-none absolute right-6 bottom-[46px] hidden font-mono text-[10.5px] text-fd-muted-foreground/80 md:block">
          {paused || still ? "Paused · pick a stop" : "Hover to pause"}
        </p>
        <style href="pattern-loop" precedence="default">
          {`@keyframes loop-in{from{opacity:0;transform:translateY(10px) scale(.98)}}`}
        </style>
      </div>
    </div>
  );
}
