import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]",
        verdigris:
          "bg-[#059669] text-white shadow-sm hover:bg-[#047857]",
        saffron:
          "bg-white text-[#0F172A] shadow-sm hover:bg-[#F1F5F9]",
        cypress:
          "bg-[#0F172A] text-white shadow-sm hover:bg-[#1E293B]",
        outline:
          "border border-border bg-white text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:bg-[#F8FAFC] hover:border-[#CBD5E1]",
        ghost: "text-foreground hover:bg-secondary",
        "ghost-light":
          "border border-white/20 bg-white/10 text-white hover:bg-white/15 hover:border-white/35",
        destructive:
          "border border-[#FECDD3] bg-[#FFF1F2] text-[#E11D48] hover:bg-[#E11D48] hover:text-white",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-6 text-sm",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
