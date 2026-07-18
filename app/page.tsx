import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/home/hero"
import { ValueProps } from "@/components/home/value-props"
import { FeaturedVehicles } from "@/components/home/featured-vehicles"
import { CtaBand } from "@/components/home/cta-band"

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ValueProps />
        <FeaturedVehicles />
        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  )
}
