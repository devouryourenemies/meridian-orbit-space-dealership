"use client"

import { FormEvent, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

interface LeadState {
  status: "idle" | "success" | "error"
  message?: string
}

function validateLead(formData: FormData): LeadState {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email, and a message." }
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailOk) {
    return { status: "error", message: "Please enter a valid email address." }
  }

  return {
    status: "success",
    message: "Transmission received — concierge control will be in touch shortly.",
  }
}

export function LeadForm() {
  const searchParams = useSearchParams()
  const vehicleId = searchParams.get("vehicle") ?? ""
  const [state, setState] = useState<LeadState>({ status: "idle" })
  const [pending, setPending] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)

    const formData = new FormData(event.currentTarget)
    const nextState = validateLead(formData)
    setState(nextState)

    if (nextState.status === "success") {
      const lead = Object.fromEntries(formData.entries())
      const current = JSON.parse(window.localStorage.getItem("meridian-orbit-leads") || "[]")
      window.localStorage.setItem(
        "meridian-orbit-leads",
        JSON.stringify([...current, { ...lead, receivedAt: new Date().toISOString() }]),
      )
      toast.success(nextState.message)
      formRef.current?.reset()
    } else {
      toast.error(nextState.message)
    }

    setPending(false)
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5">
      <input type="hidden" name="vehicleId" value={vehicleId} />

      {vehicleId && (
        <p className="rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-foreground">
          Inquiring about stock #{vehicleId}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" placeholder="Jane Doe" required autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" placeholder="(555) 000-0000" autoComplete="tel" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="jane@example.com" required autoComplete="email" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us what you're looking for or ask a question about a vehicle…"
        />
      </div>

      {state.status === "success" && <p className="text-sm text-gold">{state.message}</p>}
      {state.status === "error" && <p className="text-sm text-destructive">{state.message}</p>}

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Transmitting…" : "Transmit Inquiry"}
      </Button>
    </form>
  )
}
