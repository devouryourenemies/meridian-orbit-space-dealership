import type { Metadata } from "next"
import { Suspense } from "react"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { LeadForm } from "@/components/contact/lead-form"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Meridian Orbit about a vehicle or private request.",
}

const details = [
  { icon: Phone, label: "Phone", value: "(555) 123-4567", href: "tel:+15551234567" },
  { icon: Mail, label: "Email", value: "sales@meridianmotors.com", href: "mailto:sales@meridianmotors.com" },
  { icon: MapPin, label: "Showroom", value: "1420 Vantage Ave, Suite 100, Los Angeles, CA 90015" },
  { icon: Clock, label: "Hours", value: "Mon–Sat · 9am–7pm" },
]

export default function ContactPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border/60 bg-card">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Open a Channel
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground text-balance">
              Contact Control
            </h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground text-pretty">
              Have a question about a vehicle or looking for something specific? Send us a note and concierge control will respond personally.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Visit the orbital showroom
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We operate by appointment to give every client dedicated time. Reach out and we&apos;ll arrange a private orbital-style viewing.
            </p>

            <ul className="mt-8 space-y-6">
              {details.map((item) => (
                <li key={item.label} className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold">
                    <item.icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-medium text-foreground transition-colors hover:text-gold">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border/60 bg-card p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Transmit an inquiry
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Fields marked required must be completed.
            </p>
            <div className="mt-6">
              <Suspense fallback={null}>
                <LeadForm />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
