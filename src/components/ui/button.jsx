import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-terracotta text-ivory shadow-[0_8px_22px_rgba(217,93,57,0.28)] hover:bg-[#b94726] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(217,93,57,0.36)]",
        verdigris:
          "bg-verdigris text-ivory shadow-[0_6px_18px_rgba(26,127,114,0.25)] hover:bg-[#136359] hover:-translate-y-0.5",
        saffron:
          "bg-saffron text-cypress shadow-[0_8px_22px_rgba(227,160,36,0.3)] hover:bg-[#f0ae32] hover:-translate-y-0.5",
        cypress:
          "bg-cypress text-ivory shadow-sm hover:bg-[#1a3833] hover:-translate-y-0.5",
        outline:
          "border border-border bg-card text-foreground hover:border-cypress hover:bg-secondary/60 hover:-translate-y-0.5",
        ghost: "text-foreground hover:bg-secondary/70",
        "ghost-light":
          "border border-ivory/25 bg-ivory/10 text-linen hover:bg-ivory/20 hover:border-ivory/50 hover:-translate-y-0.5",
        destructive:
          "border border-[#b83227]/20 bg-[#fbe5e3] text-[#b83227] hover:bg-[#b83227] hover:text-white",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-12 px-7 text-[0.96rem]",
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
