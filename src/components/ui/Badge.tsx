import type { HTMLAttributes } from "react";

export type BadgeVariant =
  | "default"
  | "primary"
  | "outline"
  | "creational"
  | "structural"
  | "behavioral";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-slate-100 text-slate-700",
  primary: "bg-indigo-100 text-indigo-800",
  outline: "border border-slate-300 bg-white text-slate-700",
  creational: "bg-violet-100 text-violet-800",
  structural: "bg-sky-100 text-sky-800",
  behavioral: "bg-emerald-100 text-emerald-800",
};

export function Badge({
  children,
  className = "",
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold leading-4 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
