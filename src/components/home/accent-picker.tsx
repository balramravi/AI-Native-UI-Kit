"use client";

import { useEffect, useState } from "react";

const accents = [
  { name: "Green", value: "#25765b" },
  { name: "Blue", value: "#3559c7" },
  { name: "Violet", value: "#6d4fd1" },
  { name: "Coral", value: "#c8553d" },
  { name: "Graphite", value: "#4b5263" },
];

const KEY = "ai-accent";

/** Swatches that set `--ai-accent`, which every control reads. */
export function AccentPicker() {
  const [current, setCurrent] = useState(accents[0].value);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved && accents.some((a) => a.value === saved)) apply(saved);
  }, []);

  function apply(value: string) {
    document.documentElement.style.setProperty("--ai-accent", value);
    setCurrent(value);
    try {
      localStorage.setItem(KEY, value);
    } catch {}
  }

  return (
    <div role="group" aria-label="Accent colour" className="flex items-center gap-2.5">
      {accents.map((a) => (
        <button
          key={a.value}
          type="button"
          aria-label={`${a.name} accent`}
          aria-pressed={current === a.value}
          onClick={() => apply(a.value)}
          style={{ background: a.value }}
          className="relative size-[26px] rounded-[7px] transition-transform hover:scale-110"
        >
          {current === a.value && (
            <span
              aria-hidden="true"
              className="absolute -inset-1 rounded-[10px] border-2"
              style={{ borderColor: a.value }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
