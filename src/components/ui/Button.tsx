import { cn } from "../../lib/utils";
import React from "react";

export function Button({
  className,
  variant = "default",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" | "ghost" | "accent" | "danger" }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-white text-neutral-950 hover:bg-neutral-200": variant === "default",
          "border border-white/10 bg-neutral-800 text-white hover:bg-neutral-700": variant === "outline",
          "bg-transparent text-neutral-300 hover:text-white hover:bg-neutral-800": variant === "ghost",
          "bg-amber-500 text-neutral-950 hover:bg-amber-400": variant === "accent",
          "bg-red-600 text-white hover:bg-red-500": variant === "danger",
        },
        className
      )}
      {...props}
    />
  );
}
