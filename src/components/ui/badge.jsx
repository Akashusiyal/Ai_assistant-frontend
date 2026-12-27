import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-cypress text-ivory",
        verdigris: "bg-[#e2f1ee] text-[#136359] border border-[#1a7f72]/20",
        saffron: "bg-[#fbf2de] text-[#9b6709] border border-[#e3a024]/30",
        terracotta: "bg-[#fbe9e3] text-[#b94726] border border-[#d95d39]/25",
        outline: "border border-border bg-card text-muted-foreground",
        dark: "bg-secondary text-cypress",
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
