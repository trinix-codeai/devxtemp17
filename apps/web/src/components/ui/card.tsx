import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "surface-glow rounded-[28px] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(255,253,249,0.98),rgba(255,250,244,0.94))] p-6 shadow-[0_18px_40px_-20px_rgba(35,23,15,0.26)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-24px_rgba(35,23,15,0.3)]",
        className
      )}
      {...props}
    />
  );
}
