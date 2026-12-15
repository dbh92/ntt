import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-semibold transition-all duration-150 select-none disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white shadow-[0_3px_0_var(--brand-strong)] hover:brightness-110 active:shadow-[0_1px_0_var(--brand-strong)]",
        jade: "bg-jade text-white shadow-[0_3px_0_color-mix(in_oklab,var(--jade)_70%,black)] hover:brightness-110",
        gold: "bg-gold text-white shadow-[0_3px_0_color-mix(in_oklab,var(--gold)_70%,black)] hover:brightness-110",
        secondary: "bg-card text-ink border border-line shadow-[0_2px_0_var(--line)] hover:border-line-strong hover:bg-paper-2",
        ghost: "text-ink-soft hover:bg-paper-2 hover:text-ink",
        soft: "bg-brand-soft text-brand hover:bg-brand-muted",
        outline: "border-2 border-brand text-brand hover:bg-brand-soft",
      },
      size: {
        sm: "h-9 px-3.5 text-sm rounded-xl",
        md: "h-11 px-5 text-[15px]",
        lg: "h-13 px-7 text-base",
        xl: "h-14 px-8 text-lg",
        icon: "size-10 rounded-xl",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

type LinkButtonProps = ComponentProps<typeof Link> & VariantProps<typeof buttonVariants>;

export function LinkButton({ className, variant, size, ...props }: LinkButtonProps) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
