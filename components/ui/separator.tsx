import * as React from "react"

import { cn } from "@/lib/utils"

type SeparatorProps = React.HTMLAttributes<HTMLHRElement> & {
  orientation?: "horizontal" | "vertical"
}

const Separator = React.forwardRef<HTMLHRElement, SeparatorProps>(
  ({ className, orientation = "horizontal", ...props }, ref) => {
    return (
      <hr
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={cn(
          orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
          "shrink-0 bg-border",
          className,
        )}
        {...props}
      />
    )
  },
)
Separator.displayName = "Separator"

export { Separator }
