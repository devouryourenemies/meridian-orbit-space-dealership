import Image from "next/image"
import Link from "next/link"
import { Gauge, Fuel, Cog } from "lucide-react"
import type { Vehicle } from "@/lib/inventory/types"
import { formatMileage, formatPrice } from "@/lib/format"
import { Badge } from "@/components/ui/badge"
import { sitePath } from "@/lib/site-path"

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const photo = vehicle.photos[0]

  return (
    <Link
      href={`/inventory/${vehicle.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border/60 bg-card transition-all hover:border-gold/50 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={sitePath(photo?.url ?? "/placeholder.svg")}
          alt={photo?.alt ?? `${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {vehicle.status !== "available" && (
          <div className="absolute left-3 top-3">
            <Badge variant={vehicle.status === "sold" ? "destructive" : "secondary"} className="capitalize">
              {vehicle.status}
            </Badge>
          </div>
        )}
        {vehicle.featured && vehicle.status === "available" && (
          <div className="absolute left-3 top-3">
            <Badge className="bg-gold text-gold-foreground hover:bg-gold">Featured</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {vehicle.year} · {vehicle.bodyStyle}
        </p>
        <h3 className="mt-1 text-lg font-semibold leading-tight text-foreground text-balance">
          {vehicle.make} {vehicle.model}
        </h3>
        {vehicle.trim && (
          <p className="text-sm text-muted-foreground">{vehicle.trim}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Gauge className="size-3.5" />
            {formatMileage(vehicle.mileage)}
          </span>
          <span className="flex items-center gap-1.5">
            <Fuel className="size-3.5" />
            {vehicle.fuelType}
          </span>
          <span className="flex items-center gap-1.5">
            <Cog className="size-3.5" />
            {vehicle.drivetrain}
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-border/60 pt-4">
          <span className="text-xl font-semibold text-foreground">
            {formatPrice(vehicle.price)}
          </span>
          <span className="text-sm font-medium text-gold transition-colors group-hover:text-foreground">
            View details
          </span>
        </div>
      </div>
    </Link>
  )
}
