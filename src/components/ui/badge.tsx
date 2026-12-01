import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "success" | "warning" | "muted" | "destructive" | "outline" | "gold";

/** Status reads as a small colored dot plus quiet text — no tinted pill. */
const dotClasses: Record<Variant, string> = {
  default: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  muted: "bg-muted-foreground/50",
  destructive: "bg-destructive",
  outline: "bg-foreground/40",
  gold: "bg-gold-dark",
};

const textClasses: Record<Variant, string> = {
  default: "text-foreground",
  success: "text-foreground",
  warning: "text-foreground",
  muted: "text-muted-foreground",
  destructive: "text-foreground",
  outline: "text-foreground",
  gold: "text-foreground",
};

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap",
        textClasses[variant],
        className
      )}
      {...props}
    >
      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotClasses[variant])} aria-hidden="true" />
      {children}
    </span>
  );
}
