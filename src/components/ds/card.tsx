import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const cardVariants = cva("rounded-2xl border text-card-foreground transition-all duration-500 ease-luxe", {
  variants: {
    variant: {
      surface: "border-border bg-card shadow-soft",
      glass: "border-border bg-card/60 backdrop-blur-xl",
      outline: "border-border bg-transparent",
      interactive: "border-border bg-card shadow-soft hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift",
    },
    padding: { none: "", md: "p-6", lg: "p-8 md:p-10" },
  },
  defaultVariants: { variant: "surface", padding: "md" },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

/** Container surface for grouped content. */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, variant, padding, ...props }, ref) => (
  <div ref={ref} className={cn(cardVariants({ variant, padding }), className)} {...props} />
));
Card.displayName = "Card";

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
/** Card heading set in the display serif. */
export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn("font-display text-3xl leading-tight", className)} {...props} />
));
CardTitle.displayName = "CardTitle";

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}
/** Muted supporting text inside a card. */
export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => <p ref={ref} className={cn("text-sm leading-relaxed text-muted-foreground", className)} {...props} />,
);
CardDescription.displayName = "CardDescription";
