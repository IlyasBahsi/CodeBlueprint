import type { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export function Card({
  children,
  className = "",
  interactive = false,
  ...props
}: CardProps) {
  const hoverStyles = interactive
    ? "transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg"
    : "";

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
