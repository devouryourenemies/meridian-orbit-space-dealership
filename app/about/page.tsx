import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Meridian Orbit — a private dealership with a space-age showroom theme.",
}

const stats = [
  { value: "15+", label: "Years in business" },
  { value: "1,200+", label: "Vehicles delivered" },
  { value: "4.9/5", label: "Average client rating" },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border/60 bg-card">
          <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Our Orbit
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground text-balance sm:text-5xl">
              A private dealership built for a cleaner orbit.
            </h1>
          </div>
        </div>

        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="space-y-6 leading-relaxed text-muted-foreground text-pretty">
            <p>
              Meridian Orbit began with the same private dealership structure from the provided scaffold, then shifted the presentation into a modern space theme: dark showroom, luminous accents, and a curated fleet instead of a crowded lot.
            </p>
            <p>
              As a private dealership, we still work by appointment. That means dedicated time, straight answers, and no pressure — just a more cinematic orbital showroom around the same buying flow.
            </p>
            <p>
              Inventory stays grounded through DealerCenter, so the cosmic theme does not interfere with the operational layer: stock, pricing, and availability remain accurate and transparent.
            </p>
          </div>

          <div className="mt-12 grid gap-6 border-y border-border/60 py-10 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-3xl font-semibold text-foreground">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/inventory">Launch Inventory</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Open a Channel</Link>
            </Button>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
