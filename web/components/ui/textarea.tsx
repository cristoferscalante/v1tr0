import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        // text-base en móvil evita el zoom automático de Safari iOS al enfocar.
        "flex min-h-[80px] w-full rounded-xl border border-custom-2/30 bg-custom-1/30 px-3 py-2 text-base md:text-sm ring-offset-background placeholder:text-textSubtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
