import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/** Apple-style pills: sentence case, soft weight, colour shifts on hover. */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-transparent font-sans text-[15px] font-normal tracking-[-.01em] whitespace-nowrap transition-[color,border-color,background-color,box-shadow] duration-200 outline-none select-none focus-visible:ring-[3px] focus-visible:ring-berry/25 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-berry text-cream hover:bg-[#7E2C5B]",
        outline: "border-berry text-berry hover:bg-berry hover:text-cream",
        secondary: "bg-berry/[.07] text-berry hover:bg-berry/[.12]",
        light: "bg-[#FFFCF7] text-berry hover:bg-white",
        ghost: "text-berry hover:bg-berry/[.06]",
        link: "h-auto rounded-none px-0 text-berry hover:underline hover:underline-offset-4",
      },
      size: {
        default: "h-11 px-[22px]",
        sm: "h-9 px-4 text-[14px]",
        lg: "h-[50px] px-8 text-[16px]",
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

/** Button label (kept as a component so labels stay consistent everywhere) */
function Roll({ children }: { children: string }) {
  return <span>{children}</span>
}

export { Button, Roll, buttonVariants }
