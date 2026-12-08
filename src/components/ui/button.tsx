import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Square, letter-spaced buttons, as in the brand kit. Filled variants
 * swipe a second colour up from below on hover (see `.btn-swipe`).
 */
const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center gap-3 border border-transparent text-[12px] font-medium tracking-[0.18em] whitespace-nowrap uppercase transition-[color,border-color,background-color] duration-500 outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** berry, coral swipe */
        default: "btn-swipe bg-berry text-cream [--swipe:var(--color-coral)] hover:text-berry focus-visible:text-berry",
        /** coral, cream swipe (for berry grounds) */
        coral: "btn-swipe bg-coral text-berry [--swipe:var(--color-cream)]",
        /** cream, coral swipe (for berry grounds) */
        cream: "btn-swipe bg-cream text-berry [--swipe:var(--color-coral)]",
        outline: "btn-swipe border-berry/35 bg-transparent text-berry [--swipe:var(--color-berry)] hover:border-berry hover:text-cream focus-visible:text-cream",
        ghost: "text-berry hover:bg-shell",
        link: "h-auto px-0 tracking-[0.04em] normal-case text-[14px] font-normal underline underline-offset-[6px] decoration-1",
      },
      size: {
        default: "h-[52px] px-8",
        sm: "h-10 px-5 text-[11px]",
        lg: "h-14 px-10",
        icon: "size-11",
        "icon-sm": "size-9",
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
    />
  )
}

export { Button, buttonVariants }
