import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Check, Phone } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getInventoryAdapter } from "@/lib/inventory"
import { mockVehicles } from "@/lib/inventory/mock-data"
import { sitePath } from "@/lib/site-path"
import { formatMileage, formatPrice } from "@/lib/format"

type Params = Promise<{ id: string }>

export function generateStaticParams() {
  return mockVehicles.map((vehicle) => ({ id: vehicle.id }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params
  const vehicle = await getInventoryAdapter().getVehicleById(id)
  if (!vehicle) return { title: "Vehicle not found" }
  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    description: vehicle.description,
  }
}

export default async function VehicleDetailPage({ params }: { params: Params }) {
  const { id } = await params
  const vehicle = await getInventoryAdapter().getVehicleById(id)

  if (!vehicle) {
    notFound()
  }

  const photo = vehicle.photos[0]
  const specs: { label: string; value: string }[] = [
    { label: "Mileage", value: formatMileage(vehicle.mileage) },
    { label: "Body Style", value: vehicle.bodyStyle },
    { label: "Engine", value: vehicle.engine },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Drivetrain", value: vehicle.drivetrain },
    { label: "Fuel Type", value: vehicle.fuelType },
    { label: "Exterior", value: vehicle.exteriorColor },
    { label: "Interior", value: vehicle.interiorColor },
    {
      label: "Economy",
      value:
        vehicle.mpgCity && vehicle.mpgHighway
          ? `${vehicle.mpgCity} city / ${vehicle.mpgHighway} hwy`
          : "—",
    },
    { label: "VIN", value: vehicle.vin },
    { label: "Stock #", value: vehicle.stockNumber },
    { label: "Year", value: String(vehicle.year) },
  ]

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground">
            <Link href="/inventory">
              <ArrowLeft className="size-4" />
              Back to inventory
            </Link>
          </Button>

          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border/60 bg-muted">
                <Image
                  src={sitePath(photo?.url ?? "/placeholder.svg")}
                  alt={photo?.alt ?? `${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-foreground">Overview</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">
                  {vehicle.description}
                </p>
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-foreground">Features</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {vehicle.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="size-4 shrink-0 text-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-foreground">Specifications</h2>
                <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between border-b border-border/60 pb-3"
                    >
                      <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                      <dd className="text-sm font-medium text-foreground">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:h-fit">
              <div className="rounded-xl border border-border/60 bg-card p-6">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {vehicle.year} · {vehicle.bodyStyle}
                </p>
                <h1 className="mt-1 font-serif text-2xl font-semibold leading-tight text-foreground text-balance">
                  {vehicle.make} {vehicle.model}
                </h1>
                {vehicle.trim && (
                  <p className="text-sm text-muted-foreground">{vehicle.trim}</p>
                )}

                <div className="mt-4 flex items-center gap-3">
                  <span className="text-3xl font-semibold text-foreground">
                    {formatPrice(vehicle.price)}
                  </span>
                  {vehicle.status !== "available" && (
                    <Badge variant={vehicle.status === "sold" ? "destructive" : "secondary"} className="capitalize">
                      {vehicle.status}
                    </Badge>
                  )}
                </div>

                <Separator className="my-6" />

                <div className="space-y-3">
                  <Button asChild size="lg" className="w-full">
                    <Link href={`/contact?vehicle=${vehicle.id}`}>Inquire About This Vehicle</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="w-full">
                    <a href="tel:+15551234567">
                      <Phone className="size-4" />
                      Call {"(555) 123-4567"}
                    </a>
                  </Button>
                </div>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Private viewings and delivery available by appointment.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
