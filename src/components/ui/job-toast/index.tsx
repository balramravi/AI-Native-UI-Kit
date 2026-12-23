"use client";

import { Check, Loader2, X } from "lucide-react";
import type { ReactNode } from "react";

export interface JobToastProps {
  /** e.g. "Generating 4 images". */
  title: ReactNode;
  status: "running" | "done" | "failed";
  /** 0–1 while running. Omit for an indeterminate bar. */
  progress?: number;
  /** Second line, e.g. "About 20 seconds left" or the error. */
  detail?: ReactNode;
  /** Main action once done, e.g. "View". */
  actionLabel?: string;
  onAction?: () => void;
  /** Secondary action, e.g. "Undo" or "Retry". */
  secondaryLabel?: string;
  onSecondary?: () => void;
  onDismiss?: () => void;
  className?: string;
}

/**
 * A small notice for AI work that runs in the background, so people can keep
 * going and come back when it's ready.
 */
export function JobToast({
  title,
  status,
  progress,
  detail,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
  onDismiss,
  className = "",
}: JobToastProps) {
  return (
    <div
      role="status"
      className={
        "[--a:var(--ai-accent,#25765b)] relative w-full max-w-[340px] overflow-hidden rounded-2xl bg-zinc-900 p-3.5 pr-10 text-white shadow-[0_12px_30px_-10px_rgba(15,25,45,.45)] dark:bg-zinc-800 " +
        className
      }
    >
      <div className="flex items-start gap-3">
        <span
          className={
            "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full " +
            (status === "done" ? "bg-(--a)" : status === "failed" ? "bg-red-600" : "bg-white/10")
          }
        >
          {status === "running" && <Loader2 size={14} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />}
          {status === "done" && <Check size={14} strokeWidth={3} aria-hidden="true" />}
          {status === "failed" && <X size={14} strokeWidth={3} aria-hidden="true" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[13.5px] font-medium">{title}</div>
          {detail && <div className="mt-0.5 text-xs text-zinc-400">{detail}</div>}
          {(actionLabel || secondaryLabel) && status !== "running" && (
            <div className="mt-2.5 flex gap-3 text-[13px] font-medium">
              {actionLabel && (
                <button type="button" onClick={onAction} className="text-[color-mix(in_oklab,var(--a)_45%,white)] hover:underline">
                  {actionLabel}
                </button>
              )}
              {secondaryLabel && (
                <button type="button" onClick={onSecondary} className="text-zinc-300 hover:underline">
                  {secondaryLabel}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="absolute top-3 right-3 grid size-6 place-items-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-white"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
      {status === "running" && (
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10" aria-hidden="true">
          <div
            className={
              "h-full bg-(--a) transition-[width] duration-300 " +
              (progress === undefined ? "w-1/3 animate-[jt-slide_1.2s_ease-in-out_infinite]" : "")
            }
            style={progress === undefined ? undefined : { width: `${Math.round(progress * 100)}%` }}
          />
          <style href="ai-job-toast" precedence="default">
            {`@keyframes jt-slide{from{transform:translateX(-100%)}to{transform:translateX(300%)}}`}
          </style>
        </div>
      )}
    </div>
  );
}
