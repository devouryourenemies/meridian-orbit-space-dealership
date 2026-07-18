"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}

function SelectTrigger({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex h-10 w-full items-center rounded-md border border-input bg-background px-3 py-2 text-sm", className)} {...props}>
      {children}
    </div>
  )
}

function SelectContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md", className)} {...props}>
      {children}
    </div>
  )
}

function SelectItem({ className, children, value, ...props }: React.OptionHTMLAttributes<HTMLOptionElement>) {
  return (
    <option className={cn(className)} value={value} {...props}>
      {children}
    </option>
  )
}

function SelectValue({ placeholder, children }: { placeholder?: string; children?: React.ReactNode }) {
  return <>{children ?? placeholder ?? null}</>
}

export { Select, SelectTrigger, SelectContent, SelectItem, SelectValue }
