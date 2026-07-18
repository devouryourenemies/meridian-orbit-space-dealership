import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { sitePath } from "@/lib/site-path"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <Image
          src={sitePath("/hero-showroom.png")}
          alt="Luxury vehicle in an orbital private showroom"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/88 to-background/35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(125,175,255,0.25),transparent_28%),radial-gradient(circle_at_86%_42%,rgba(255,218,130,0.13),transparent_18%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-gold">
            Private Orbital Dealership · Est. 2009
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
            Exceptional vehicles staged in a private space-age showroom.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Meridian Orbit keeps the premium dealership structure from the provided scaffold, now wrapped in a cosmic showroom: curated inventory, concierge access, and DMS-ready live stock.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/inventory" className={buttonVariants({ size: "lg" })}>
              Launch Inventory
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Book a Docking
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
