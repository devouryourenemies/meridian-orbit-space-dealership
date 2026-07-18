import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"

export function CtaBand() {
  return (
    <section className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-balance">
            Looking for a specific launch window?
          </h2>
          <p className="mt-3 leading-relaxed text-primary-foreground/70 text-pretty">
            Tell us what you have in mind. We source vehicles by request and alert you the moment the right unit enters orbit.
          </p>
        </div>
        <Link
          href="/contact"
          className={buttonVariants({
            size: "lg",
            variant: "secondary",
            className: "shrink-0",
          })}
        >
          Open a Channel
        </Link>
      </div>
    </section>
  )
}
