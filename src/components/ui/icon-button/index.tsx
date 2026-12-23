"use client";

import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick"> {
  /** The icon. */
  icon: ReactNode;
  /** Visible caption under the button, also used as its accessible name. */
  label: string;
  /** Make it a toggle with a pressed state. */
  toggle?: boolean;
  /** Controlled pressed state (toggle only). */
  pressed?: boolean;
  /** Initial pressed state when uncontrolled (toggle only). */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** Caption while pressed, e.g. "Pinned". */
  pressedLabel?: string;
  /** Icon while pressed, e.g. a play icon for a stop button. */
  pressedIcon?: ReactNode;
  /**
   * For one-shot actions: a confirmation the caption shows for a moment after
   * a click, e.g. "Copied".
   */
  flashLabel?: string;
  /** Pulse a ring around the button while it isn't pressed, e.g. while generating. */
  pulse?: boolean;
  onClick?: () => void;
  /** Hide the visible caption. The label is still read by screen readers. */
  hideLabel?: boolean;
}

/**
 * A compact action with a visible caption that says what it did, and a clear
 * pressed state when it toggles.
 */
export function IconButton({
  icon,
  label,
  toggle = false,
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  pressedLabel,
  pressedIcon,
  flashLabel,
  pulse = false,
  onClick,
  hideLabel = false,
  className = "",
  ...props
}: IconButtonProps) {
  const [inner, setInner] = useState(defaultPressed);
  const pressed = toggle ? (pressedProp ?? inner) : false;
  const [flash, setFlash] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const click = () => {
    onClick?.();
    if (toggle) {
      const next = !pressed;
      if (pressedProp === undefined) setInner(next);
      onPressedChange?.(next);
    } else if (flashLabel) {
      clearTimeout(timer.current);
      setFlash(true);
      timer.current = setTimeout(() => setFlash(false), 1400);
    }
  };

  const caption = flash ? flashLabel : pressed && pressedLabel ? pressedLabel : label;
  const active = pressed || flash;

  return (
    <span className="[--a:var(--ai-accent,#25765b)] inline-grid justify-items-center gap-2 text-[12.5px] text-zinc-600 dark:text-zinc-400">
      <button
        type="button"
        {...props}
        aria-label={pressed && pressedLabel ? pressedLabel : label}
        aria-pressed={toggle ? pressed : undefined}
        onClick={click}
        className={
          "grid size-14 place-items-center rounded-2xl transition-[transform,background,color,box-shadow] duration-200 " +
          "shadow-[inset_0_1px_0_rgba(255,255,255,.6),0_1px_2px_rgba(15,25,45,.1),0_4px_10px_rgba(15,25,45,.06)] " +
          "active:scale-[.94] active:shadow-[inset_0_2px_4px_rgba(15,25,45,.14)] " +
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a) " +
          "disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-5 " +
          (active
            ? "bg-(--a) text-white "
            : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:text-white ") +
          (pulse && !pressed ? "animate-[ib-pulse_1.2s_ease-in-out_infinite] motion-reduce:animate-none " : "") +
          className
        }
      >
        {pressed && pressedIcon ? pressedIcon : icon}
      </button>
      <span aria-live="polite" className={hideLabel ? "sr-only" : undefined}>
        {caption}
      </span>
      <style href="ai-icon-button" precedence="default">
        {`@keyframes ib-pulse{50%{box-shadow:0 0 0 7px color-mix(in oklab,var(--ai-accent,#25765b) 20%,transparent)}}`}
      </style>
    </span>
  );
}
