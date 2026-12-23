"use client";

import { Check, ShieldAlert } from "lucide-react";
import { useState, type ReactNode } from "react";

export interface ProposedAction {
  id: string;
  label: ReactNode;
  detail?: ReactNode;
  /** High-risk actions start unticked and are flagged. */
  risk?: "low" | "high";
}

export interface ActionApprovalProps {
  actions?: ProposedAction[];
  title?: ReactNode;
  /** Fires with the ids the person approved. */
  onApprove?: (ids: string[]) => void;
  onCancel?: () => void;
  /** Fires when the person undoes an approval. Omit to hide Undo. */
  onUndo?: () => void;
  className?: string;
}

const DEFAULT_ACTIONS: ProposedAction[] = [
  { id: "draft", label: "Draft replies to 4 customers", detail: "Saved as drafts, nothing is sent" },
  { id: "label", label: "Label 12 tickets “onboarding”", detail: "Can be removed later" },
  { id: "close", label: "Close 3 duplicate tickets", detail: "Customers get a notification", risk: "high" },
];

/**
 * The actions an AI wants to take, for a person to review before anything
 * happens. Risky actions start unticked, and the approve button says exactly
 * how many will run.
 */
export function ActionApproval({
  actions = DEFAULT_ACTIONS,
  title = "Review before I act",
  onApprove,
  onCancel,
  onUndo,
  className = "",
}: ActionApprovalProps) {
  const [picked, setPicked] = useState(() => actions.filter((a) => a.risk !== "high").map((a) => a.id));
  const [approved, setApproved] = useState<string[] | null>(null);

  if (approved) {
    return (
      <div className={"[--a:var(--ai-accent,#25765b)] w-full max-w-[340px] rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 " + className}>
        <div role="status" className="flex items-center gap-2.5 text-sm text-zinc-900 dark:text-zinc-100">
          <span className="grid size-6 place-items-center rounded-full bg-(--a) text-white">
            <Check size={14} strokeWidth={3} aria-hidden="true" />
          </span>
          {approved.length} {approved.length === 1 ? "action" : "actions"} approved
        </div>
        {onUndo && (
          <button
            type="button"
            onClick={() => {
              setApproved(null);
              onUndo();
            }}
            className="mt-3 text-[13px] font-medium text-(--a) hover:underline dark:text-[color-mix(in_oklab,var(--a)_55%,white)]"
          >
            Undo
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={
        "[--a:var(--ai-accent,#25765b)] w-full max-w-[340px] rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 " +
        className
      }
    >
      <b className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{title}</b>
      <ul className="mt-3 grid gap-1">
        {actions.map((a) => {
          const on = picked.includes(a.id);
          return (
            <li key={a.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/60">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => setPicked(on ? picked.filter((p) => p !== a.id) : [...picked, a.id])}
                  className="mt-0.5 size-4 shrink-0 accent-(--a)"
                />
                <span className="text-[13.5px] leading-snug">
                  <span className="text-zinc-900 dark:text-zinc-100">{a.label}</span>
                  {a.risk === "high" && (
                    <span className="ml-1.5 inline-flex items-center gap-1 rounded-md bg-amber-100 px-1.5 py-px align-middle text-[10.5px] font-medium text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      <ShieldAlert size={11} aria-hidden="true" /> Check
                    </span>
                  )}
                  {a.detail && <span className="mt-0.5 block text-xs text-zinc-500">{a.detail}</span>}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="h-9 rounded-xl px-3.5 text-[13px] font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          disabled={!picked.length}
          onClick={() => {
            setApproved(picked);
            onApprove?.(picked);
          }}
          className="h-9 rounded-xl bg-(--a) px-3.5 text-[13px] font-medium text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) disabled:cursor-not-allowed disabled:opacity-50"
        >
          {picked.length ? `Approve ${picked.length}` : "Nothing selected"}
        </button>
      </div>
    </div>
  );
}
