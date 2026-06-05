import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-stone-900 text-white hover:bg-stone-700 active:scale-[0.98]": variant === "default",
          "border border-stone-200 bg-white text-stone-900 hover:bg-stone-50": variant === "outline",
          "text-stone-600 hover:bg-stone-100 hover:text-stone-900": variant === "ghost",
          "bg-red-500 text-white hover:bg-red-600": variant === "destructive",
        },
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-5 py-2.5 text-sm": size === "md",
          "px-7 py-3.5 text-base": size === "lg",
        },
        className
      )}
      {...props}
    />
  );
}