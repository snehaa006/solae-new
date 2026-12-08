import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/** Soft pill buttons, lowercase copy. */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full border border-transparent font-sans text-[14.5px] font-medium whitespace-nowrap transition-[color,border-color,background-color,transform] duration-300 outline-none select-none active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-berry text-cream hover:bg-[#561538]",
        outline: "border-berry/30 bg-transparent text-berry hover:border-berry hover:bg-berry hover:text-cream",
        light: "bg-paper text-berry hover:bg-cream",
        ghost: "text-berry hover:bg-berry/[.06]",
        link: "h-auto rounded-none px-0 text-berry underline decoration-1 underline-offset-[5px] hover:decoration-2",
      },
      size: {
        default: "h-12 px-8",
        sm: "h-10 px-6 text-[13.5px]",
        lg: "h-14 px-10 text-[15px]",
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
