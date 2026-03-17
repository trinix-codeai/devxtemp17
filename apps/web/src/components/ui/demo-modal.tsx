import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type DemoModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
};

export function DemoModal({ open, title, onClose, children }: DemoModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4" role="dialog" aria-modal="true">
      <div className={cn("w-full max-w-3xl rounded-3xl border bg-white p-6 shadow-2xl")}> 
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="font-[var(--font-fraunces)] text-2xl">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border px-3 py-1 text-sm font-semibold text-zinc-600 hover:border-sunrise-500 hover:text-sunrise-500"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
