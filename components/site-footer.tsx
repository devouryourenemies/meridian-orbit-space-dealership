import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
              Meridian
            </span>
            <span className="text-xl font-light tracking-tight text-gold">Orbit</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A space-themed private dealership curating premium vehicles with a cinematic showroom, concierge access, and DMS-powered inventory.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Explore</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/inventory" className="text-muted-foreground transition-colors hover:text-foreground">
                Inventory
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-muted-foreground transition-colors hover:text-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-muted-foreground transition-colors hover:text-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Visit</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>1420 Vantage Ave, Suite 100, Los Angeles, CA 90015</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-gold" />
              <span>Mon–Sat · 9am–7pm</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a href="tel:+15551234567" className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Phone className="size-4 shrink-0 text-gold" />
                {"(555) 123-4567"}
              </a>
            </li>
            <li>
              <a href="mailto:sales@meridianmotors.com" className="flex items-center gap-2 transition-colors hover:text-foreground">
                <Mail className="size-4 shrink-0 text-gold" />
                sales@meridianmotors.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Meridian Orbit. All rights reserved.</p>
          <p>Inventory telemetry powered by DealerCenter DMS.</p>
        </div>
      </div>
    </footer>
  )
}
