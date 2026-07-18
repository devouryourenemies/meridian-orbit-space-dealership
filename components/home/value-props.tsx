import { BadgeCheck, HandCoins, ShieldCheck, Sparkles } from "lucide-react"

const items = [
  {
    icon: BadgeCheck,
    title: "Mission-Selected",
    description: "Every vehicle is personally chosen, inspected, and cleared before it enters the orbital collection.",
  },
  {
    icon: ShieldCheck,
    title: "Flight Checked",
    description: "Multi-point inspection, clean history reports, and private viewing readiness on every car.",
  },
  {
    icon: HandCoins,
    title: "Clear Orbit Pricing",
    description: "Fair, market-based pricing with no hidden fees, pressure tactics, or surprise re-entry costs.",
  },
  {
    icon: Sparkles,
    title: "Concierge Control",
    description: "Private viewings, financing guidance, and delivery coordinated like a clean mission handoff.",
  },
]

export function ValueProps() {
  return (
    <section className="border-y border-border/60 bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {items.map((item) => (
          <div key={item.title} className="flex flex-col">
            <div className="flex size-11 items-center justify-center rounded-lg bg-gold/10 text-gold">
              <item.icon className="size-5" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
