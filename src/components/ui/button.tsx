import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50",
  { 
    variants: { 
      variant: { default: "bg-primary text-white shadow hover:bg-primary/90" }, 
      size: { default: "h-9 px-4 py-2", lg: "h-10 px-6" } 
    }, 
    defaultVariants: { variant: "default", size: "default" } 
  }
)

export function Button({ className, variant, size, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />
}
