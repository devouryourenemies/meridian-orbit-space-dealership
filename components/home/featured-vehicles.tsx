import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getInventoryAdapter } from "@/lib/inventory"
import { VehicleCard } from "@/components/vehicle-card"
import { Button, buttonVariants } from "@/components/ui/button"

export async function FeaturedVehicles() {
  const vehicles = await getInventoryAdapter().getFeaturedVehicles(3)

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
            The Fleet
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground text-balance sm:text-4xl">
            Featured orbit-ready vehicles
          </h2>
        </div>
        <Button asChild variant="ghost" className="text-gold hover:text-foreground">
          <Link href="/inventory">
            View full fleet
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </section>
  )
}
