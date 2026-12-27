import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#0F172A] text-white",
        verdigris: "bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]",
        saffron: "bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]",
        terracotta: "bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]",
        outline: "border border-border bg-white text-[#475569]",
        dark: "bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
