import * as React from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base text-foreground transition-colors duration-300 placeholder:text-muted-foreground/60 outline-none focus-visible:border-gold disabled:cursor-not-allowed disabled:opacity-40 aria-[invalid=true]:border-destructive";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}
/** Mono uppercase form label. */
export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(({ className, ...props }, ref) => (
  <label ref={ref} className={cn("font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground", className)} {...props} />
));
Label.displayName = "Label";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
/** Underline text input — editorial, minimal. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(fieldBase, "h-12", className)} {...props} />
));
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}
/** Underline multi-line input. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(fieldBase, "min-h-28 resize-none", className)} {...props} />
));
Textarea.displayName = "Textarea";
