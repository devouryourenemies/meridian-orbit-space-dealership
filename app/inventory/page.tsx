import type { Metadata } from "next"
import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FilterBar } from "@/components/inventory/filter-bar"
import { VehicleCard } from "@/components/vehicle-card"
import { getInventoryAdapter } from "@/lib/inventory"

export const metadata: Metadata = {
  title: "Inventory",
  description: "Browse the full space-themed fleet of hand-selected pre-owned vehicles.",
}

export default async function InventoryPage() {
  const adapter = getInventoryAdapter()
  const [{ vehicles, total }, options] = await Promise.all([
    adapter.getVehicles({ sort: "newest" }),
    adapter.getFilterOptions(),
  ])

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border/60 bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              The Fleet
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground text-balance">
              Orbital Inventory
            </h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground text-pretty">
              Every vehicle in the fleet is hand-selected, inspected, and detailed.
              The static scaffold ships with all vehicles visible; the filter controls are ready
              for the live DMS-backed inventory layer.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Suspense fallback={null}>
            <FilterBar options={options} />
          </Suspense>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {total} {total === 1 ? "vehicle" : "vehicles"} in orbit
            </p>
          </div>

          {vehicles.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="mt-16 flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
              <h2 className="text-lg font-semibold text-foreground">No vehicles found</h2>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Try adjusting or clearing your filters to see more of our fleet.
              </p>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
