import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const avatarVariants = cva("relative shrink-0 overflow-hidden bg-elevated", {
  variants: {
    size: { sm: "size-10", md: "size-16", lg: "size-28", portrait: "aspect-[3/4] w-full" },
    shape: { circle: "rounded-full", rounded: "rounded-2xl" },
  },
  defaultVariants: { size: "md", shape: "circle" },
});

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof avatarVariants> {
  src: string;
  alt: string;
  /** Adds a gold ring. */
  ring?: boolean;
}

/** Profile image in circle or portrait form. */
export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(({ src, alt, size, shape, ring = false, className, ...props }, ref) => (
  <div ref={ref} className={cn(avatarVariants({ size, shape }), ring && "ring-2 ring-gold ring-offset-4 ring-offset-background", className)} {...props}>
    <img src={src} alt={alt} className="size-full object-cover" loading="lazy" />
  </div>
));
Avatar.displayName = "Avatar";
