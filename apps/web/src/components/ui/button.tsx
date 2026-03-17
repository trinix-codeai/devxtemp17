import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-[linear-gradient(135deg,var(--sunrise-500),#f59768)] text-white shadow-[0_18px_28px_-16px_rgba(255,127,74,0.9)] hover:-translate-y-0.5 hover:shadow-[0_22px_34px_-16px_rgba(255,127,74,0.72)] focus-visible:ring-sunrise-500",
        secondary:
          "border border-sunrise-500/70 bg-white/75 text-sunrise-500 hover:-translate-y-0.5 hover:bg-sunrise-500/10 focus-visible:ring-sunrise-500",
        ghost:
          "bg-transparent text-zinc-600 hover:-translate-y-0.5 hover:bg-zinc-200/40 focus-visible:ring-zinc-400"
      }
    },
    defaultVariants: {
      variant: "primary"
    }
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}
