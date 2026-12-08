import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-transparent bg-clip-padding text-[0.95rem] font-medium tracking-[0.02em] whitespace-nowrap transition-[color,background-color,box-shadow,transform] outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** berry, apricot tide on hover */
        default:
          "curtain bg-primary text-primary-foreground [--curtain:var(--color-apricot)] hover:text-berry focus-visible:text-berry",
        /** coral, berry tide on hover */
        coral:
          "curtain bg-coral text-berry [--curtain:var(--color-berry)] hover:text-cream focus-visible:text-cream",
        outline:
          "border-berry/25 bg-transparent text-berry hover:border-berry hover:bg-shell aria-expanded:bg-shell",
        secondary: "bg-secondary text-secondary-foreground hover:bg-coral/40",
        ghost: "text-berry hover:bg-shell aria-expanded:bg-shell",
        destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "rounded-none px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-9 px-4 text-[0.85rem]",
        lg: "h-14 px-8",
        icon: "size-11",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {children}
    </Comp>
  )
}

export { Button, buttonVariants }
