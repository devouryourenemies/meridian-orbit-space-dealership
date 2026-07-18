"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  CircleDollarSign,
  Fuel,
  Gauge,
  Layers3,
  LockKeyhole,
  Mail,
  PhoneCall,
  RefreshCcw,
  Settings2,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react"

import {
  apiEnvVars,
  dealershipBrand,
  faqItems,
  fallbackInventory,
  heroMetrics,
  integrationBullets,
  launchSignals,
  navItems,
  serviceModules,
  syncSteps,
} from "@/data/dealership"
import { loadInventory } from "@/lib/supergood"
import type { DealershipVehicle } from "@/data/dealership"
import { Button } from "@/components/ui/button"

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.38em] text-white/55">{eyebrow}</p>
      <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">{description}</p>
    </div>
  )
}

function VehicleCard({ vehicle, featured = false }: { vehicle: DealershipVehicle; featured?: boolean }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[1.75rem] border transition duration-300 ${
        featured
          ? "border-amber-300/25 bg-white/[0.06] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_100px_-40px_rgba(0,0,0,0.9)]"
          : "border-white/10 bg-white/[0.04] p-4 hover:-translate-y-1 hover:border-amber-200/20 hover:bg-white/[0.055]"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.16),transparent_45%)] opacity-0 transition duration-300 group-hover:opacity-100" />

      <div className="relative space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/50">
              {vehicle.sourceTag ?? "Private inventory"}
            </p>
            <h3 className={`${featured ? "mt-2 text-2xl" : "mt-2 text-lg"} font-display tracking-tight text-white`}>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
            {vehicle.trim ? <p className="mt-1 text-sm text-white/65">{vehicle.trim}</p> : null}
          </div>

          <div className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-amber-100/90">
            {vehicle.status}
          </div>
        </div>

        <div
          className={`relative overflow-hidden rounded-[1.5rem] border border-white/10 ${
            featured ? "aspect-[16/10]" : "aspect-[5/3]"
          } bg-[linear-gradient(135deg,rgba(14,18,28,0.95),rgba(6,7,10,0.95))]`}
        >
          {vehicle.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={vehicle.photoUrl}
              alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-end justify-between bg-[radial-gradient(circle_at_50%_35%,rgba(134,161,255,0.14),transparent_35%),linear-gradient(135deg,rgba(255,255,255,0.02),transparent_50%),linear-gradient(180deg,rgba(5,6,10,0.15),rgba(5,6,10,0.88))] p-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[10px] uppercase tracking-[0.32em] text-white/55">
                  <CarFront className="size-3.5" />
                  Inventory preview
                </div>
                <div className="space-y-1 text-white/80">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/45">Ready for export</p>
                  <p className="font-display text-xl tracking-tight">DealerCenter synced tile</p>
                </div>
              </div>

              <div className="rounded-full border border-white/10 bg-black/30 p-3 text-white/70 backdrop-blur">
                <CarFront className="size-6" />
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">Price</p>
            <p className="mt-1 text-lg font-semibold text-amber-100">{vehicle.price}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">Mileage</p>
            <p className="mt-1 text-lg font-semibold text-white">{vehicle.mileage}</p>
          </div>
          {vehicle.stockNumber ? (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">Stock</p>
              <p className="mt-1 text-sm font-medium text-white">{vehicle.stockNumber}</p>
            </div>
          ) : null}
          <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">Powertrain</p>
            <p className="mt-1 text-sm font-medium text-white">
              {vehicle.drivetrain ?? "—"} · {vehicle.transmission ?? "—"}
            </p>
          </div>
        </div>

        {vehicle.fuel ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-white/60">
            <Fuel className="size-3.5" />
            {vehicle.fuel}
          </div>
        ) : null}
      </div>
    </article>
  )
}

function IconCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl">
      <div className="flex items-start gap-4">
        <div className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-amber-100">
          {icon}
        </div>
        <div className="space-y-2">
          <h3 className="font-display text-xl tracking-tight text-white">{title}</h3>
          <p className="text-sm leading-6 text-white/65">{description}</p>
        </div>
      </div>
    </article>
  )
}

export default function DealershipHome() {
  const [vehicles, setVehicles] = useState<DealershipVehicle[]>(fallbackInventory)
  const [connectorLabel, setConnectorLabel] = useState("Local scaffold data")
  const [connectorDetail, setConnectorDetail] = useState("Waiting for Supergood API configuration.")

  useEffect(() => {
    let active = true

    loadInventory(6)
      .then(({ vehicles: inventory, source, error }) => {
        if (!active) return

        setVehicles(inventory)
        if (source === "supergood") {
          setConnectorLabel("Supergood API online")
          setConnectorDetail("Inventory is being pulled from the live DMS connector.")
        } else {
          setConnectorLabel("Scaffold mode")
          setConnectorDetail(error ? `Fallback data active · ${error}` : "Fallback data active until the endpoint is ready.")
        }
      })
      .catch((error: unknown) => {
        if (!active) return
        setVehicles(fallbackInventory)
        setConnectorLabel("Fallback data active")
        setConnectorDetail(error instanceof Error ? error.message : "Inventory request failed.")
      })

    return () => {
      active = false
    }
  }, [])

  const featuredVehicle = vehicles[0] ?? fallbackInventory[0]
  const supportingVehicles = useMemo(() => vehicles.slice(1, 4), [vehicles])

  return (
    <main className="relative overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(204,166,76,0.18),transparent_24%),radial-gradient(circle_at_top_right,rgba(87,128,255,0.14),transparent_25%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.05),transparent_32%)]" />

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#05060a]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.42em] text-white/45">{dealershipBrand.shortName}</p>
            <p className="mt-1 font-display text-xl tracking-tight text-white">{dealershipBrand.name}</p>
          </div>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-white/60 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/65 md:block">
              {connectorLabel}
            </div>
            <Button asChild size="sm" className="rounded-full bg-amber-200 text-black hover:bg-amber-100">
              <a href="#integration">View integration</a>
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:pt-16">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/15 bg-amber-200/10 px-4 py-2 text-[11px] uppercase tracking-[0.34em] text-amber-100/90">
            <Sparkles className="size-4" />
            Private dealership website scaffold
          </div>

          <div className="mt-6 space-y-5">
            <p className="text-sm uppercase tracking-[0.35em] text-white/45">DealerCenter DMS via Supergood API</p>
            <h1 className="max-w-2xl font-display text-4xl leading-none tracking-tight text-white sm:text-5xl lg:text-7xl">
              Luxury inventory with a direct line into your DMS.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              {dealershipBrand.description}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full bg-amber-200 text-black hover:bg-amber-100">
              <a href="#inventory">
                Browse inventory
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/15 bg-white/0 text-white hover:bg-white/8">
              <a href="#sync">See sync flow</a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full text-white hover:bg-white/8 hover:text-white">
              <a href="#contact">Book a private viewing</a>
            </Button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-[10px] uppercase tracking-[0.32em] text-white/45">{metric.label}</p>
                <p className="mt-2 text-sm font-medium text-white">{metric.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {launchSignals.map((signal) => (
              <span
                key={signal}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-white/60"
              >
                {signal}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/45">Connector state</p>
                <h2 className="mt-2 font-display text-2xl tracking-tight text-white">{connectorLabel}</h2>
              </div>
              <div className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.28em] text-emerald-100">
                Ready
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">{connectorDetail}</p>
          </div>

          <VehicleCard vehicle={featuredVehicle} featured />

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center gap-3 text-amber-100">
                <ShieldCheck className="size-5" />
                <p className="text-sm font-medium text-white">Private access</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/65">Appointment-led browsing, concierge contact, and premium buyer trust signals.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center gap-3 text-amber-100">
                <RefreshCcw className="size-5" />
                <p className="text-sm font-medium text-white">Fresh inventory</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/65">The connector layer keeps stock, pricing, and status synchronized with the DMS.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center gap-3 text-amber-100">
                <BadgeCheck className="size-5" />
                <p className="text-sm font-medium text-white">Static-safe</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/65">Built to export cleanly, so the shell can ship now and plug into the live API later.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="inventory" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Inventory"
          title="Vehicles ready for the private collection experience"
          description="These cards are wired as a fallback layer today and can be replaced by live Supergood payloads once the inventory endpoint is configured."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {supportingVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      <section id="sync" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Sync flow"
          title="DealerCenter to Supergood to storefront"
          description="A simple integration boundary keeps the dealership site maintainable: one connector layer, one normalized inventory contract, and a presentation layer that stays clean."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {syncSteps.map((step, index) => (
            <article key={step.title} className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-amber-100">
                  <Layers3 className="size-5" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-white/45">Step {index + 1}</p>
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-tight text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Site modules"
          title="Everything a premium dealer site needs from day one"
          description="The scaffold is structured around the real purchase journey: private browsing, a serious contact path, and dealer-grade operational tooling."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {serviceModules.map((module, index) => (
            <IconCard
              key={module.title}
              icon={
                index === 0 ? <CircleDollarSign className="size-5" /> : index === 1 ? <Truck className="size-5" /> : index === 2 ? <Settings2 className="size-5" /> : <CalendarDays className="size-5" />
              }
              title={module.title}
              description={module.description}
            />
          ))}
        </div>
      </section>

      <section id="integration" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl">
            <p className="text-[11px] uppercase tracking-[0.34em] text-white/45">Integration contract</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight text-white">Environment-driven and easy to swap later.</h2>
            <div className="mt-5 space-y-4">
              {integrationBullets.map((bullet) => (
                <div key={bullet} className="flex gap-3 text-sm leading-7 text-white/65">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-200" />
                  <p>{bullet}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-[#0b0d13] p-6 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/45">Env vars</p>
                <h3 className="mt-2 font-display text-2xl tracking-tight text-white">Drop these into the deployment.</h3>
              </div>
              <LockKeyhole className="size-5 text-amber-100" />
            </div>

            <pre className="mt-5 overflow-x-auto rounded-[1.5rem] border border-white/10 bg-black/35 p-4 text-sm leading-7 text-emerald-100/90">
{apiEnvVars.map((entry) => `NEXT_PUBLIC_${entry.split("NEXT_PUBLIC_").pop()}`).join("\n")}
            </pre>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">Lead capture</p>
                <p className="mt-2 text-sm leading-6 text-white/70">Use the contact blocks as front-end entry points for CRM, email, or a secure POST endpoint later.</p>
              </div>
              <div className="rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">Future swap</p>
                <p className="mt-2 text-sm leading-6 text-white/70">If Supergood needs secret credentials or writes, move the connector behind a server proxy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Common rollout questions"
          description="This keeps the scaffold aligned with the real launch questions before the dealership goes live."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {faqItems.map((item) => (
            <article key={item.question} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/45">Question</p>
              <h3 className="mt-3 font-display text-xl tracking-tight text-white">{item.question}</h3>
              <p className="mt-4 text-sm leading-7 text-white/65">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-amber-200/15 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-6 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.95)] backdrop-blur-2xl sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.36em] text-white/45">Next step</p>
              <h2 className="mt-3 font-display text-3xl tracking-tight text-white sm:text-4xl">
                Turn this scaffold into the dealership’s public front door.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
                Add the real Supergood endpoint, wire a lead form to your CRM, and publish the vehicle cards from DealerCenter without changing the presentation layer.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button asChild size="lg" className="rounded-full bg-amber-200 text-black hover:bg-amber-100">
                <a href="mailto:concierge@reserveautohouse.com">
                  <Mail className="size-4" />
                  Email concierge
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-white/15 bg-white/0 text-white hover:bg-white/8">
                <a href="tel:+15550000000">
                  <PhoneCall className="size-4" />
                  Call the showroom
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
