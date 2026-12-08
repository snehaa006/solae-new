import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      position="bottom-center"
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--color-berry)",
          "--normal-text": "var(--color-cream)",
          "--normal-border": "transparent",
          "--border-radius": "20px",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "!font-sans !px-6 !py-4 !text-[14px] !font-light !shadow-[0_24px_50px_-24px_rgba(107,31,74,.6)]",
          description: "!text-cream/80",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
