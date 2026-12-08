// A chunky pixel button with a hard shadow that "presses" when clicked.
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { tone?: "green" | "cyan" | "danger" };

const TONES = { green: "bg-sol-green", cyan: "bg-sol-cyan", danger: "bg-danger" };

export function PixelButton({ tone = "green", className = "", ...rest }: Props) {
  return (
    <button
      {...rest}
      className={`border-4 border-ink px-3 py-2 font-title text-[10px] uppercase leading-none text-ink shadow-[4px_4px_0_0_#9945ff]
        ${TONES[tone]} hover:brightness-110 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_#9945ff]
        focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-frost
        disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-x-0 disabled:active:translate-y-0 ${className}`}
    />
  );
}
