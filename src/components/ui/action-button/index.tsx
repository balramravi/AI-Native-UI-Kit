"use client";

import { Check, Loader2, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";

export type ActionButtonStatus = "idle" | "working" | "done";

export interface ActionButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Idle label. Defaults to "Generate". */
  children?: ReactNode;
  /** Solid accent button or a quieter secondary one. */
  variant?: "primary" | "soft";
  /** Leading icon in the idle state. Pass `null` to hide it. */
  icon?: ReactNode;
  /** Label while working. */
  workingLabel?: ReactNode;
  /** Label once the action finished. */
  doneLabel?: ReactNode;
  /** How long the done state shows before the button resets, in ms. */
  doneDuration?: number;
  /** Controlled status. Omit to let the button track the promise `onClick` returns. */
  status?: ActionButtonStatus;
  /**
   * Click handler. Return a promise and the button shows its working state
   * until it settles, then its done state.
   */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void | Promise<unknown>;
}

const variants = {
  primary:
    "min-w-44 h-11 px-5 text-[15px] text-white bg-[linear-gradient(180deg,color-mix(in_oklab,var(--a)_88%,#fff),var(--a))] " +
    "shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_1px_2px_rgba(15,25,45,.12),0_6px_14px_rgba(15,25,45,.10)]",
  soft:
    "min-w-36 h-10 px-4 text-sm border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 shadow-[0_1px_2px_rgba(15,25,45,.08)] " +
    "dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:hover:text-white",
};

/**
 * A button for AI actions with idle, working and done states. While working it
 * can't be pressed twice, and it says so.
 */
export function ActionButton({
  children = "Generate",
  variant = "primary",
  icon,
  workingLabel = "Generating…",
  doneLabel = "Done",
  doneDuration = 1600,
  status: statusProp,
  onClick,
  disabled,
  className = "",
  ...props
}: ActionButtonProps) {
  const [inner, setInner] = useState<ActionButtonStatus>("idle");
  const status = statusProp ?? inner;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const handle = async (e: MouseEvent<HTMLButtonElement>) => {
    if (status === "working") return;
    const result = onClick?.(e);
    if (statusProp !== undefined || !(result instanceof Promise)) return;
    clearTimeout(timer.current);
    setInner("working");
    try {
      await result;
      setInner("done");
      timer.current = setTimeout(() => setInner("idle"), doneDuration);
    } catch {
      setInner("idle");
    }
  };

  const leading =
    status === "working" ? (
      <Loader2 size={16} className="animate-spin" />
    ) : status === "done" ? (
      <Check size={16} />
    ) : icon === undefined ? (
      variant === "primary" ? <Sparkles size={16} /> : null
    ) : (
      icon
    );

  return (
    <button
      type="button"
      {...props}
      disabled={disabled}
      aria-busy={status === "working" || undefined}
      onClick={handle}
      data-status={status}
      className={
        "[--a:var(--ai-accent,#25765b)] relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[14px] font-medium " +
        "transition-[transform,box-shadow,background] duration-150 active:enabled:translate-y-px active:enabled:scale-[.985] " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) " +
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none " +
        "data-[status=working]:cursor-progress " +
        (variant === "primary" && status === "done" ? "!bg-[linear-gradient(180deg,#2f9b6f,#23805a)] " : "") +
        variants[variant] +
        " " +
        className
      }
    >
      {leading}
      <span>{status === "working" ? workingLabel : status === "done" ? doneLabel : children}</span>
      {status === "working" && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left animate-[ab-fill_1.4s_ease-in-out_forwards] bg-white/70"
        />
      )}
      {/* React 19 hoists this once per page. */}
      <style href="ai-action-button" precedence="default">
        {`@keyframes ab-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}
      </style>
    </button>
  );
}
