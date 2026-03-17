import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function Chip({ active = false, className, ...props }: ChipProps) {
  return (
    <button
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
        active
          ? "border-sunrise-500 bg-sunrise-500 text-white"
          : "border-zinc-300 bg-white text-zinc-700 hover:border-sunrise-500 hover:text-sunrise-500",
        className
      )}
      {...props}
    />
  );
}