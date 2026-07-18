export interface LeadState {
  status: "idle" | "success" | "error"
  message?: string
}

/**
 * Static-export note: client-side validation is used in components/contact/lead-form.tsx.
 * Move this back behind a server runtime only if the site is deployed somewhere that supports
 * API routes/server actions instead of plain cPanel static export.
 */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()
  const vehicleId = String(formData.get("vehicleId") ?? "").trim()

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in your name, email, and a message." }
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailOk) {
    return { status: "error", message: "Please enter a valid email address." }
  }

  const lead = { name, email, phone, message, vehicleId: vehicleId || null, receivedAt: new Date().toISOString() }

  // TODO: Forward to your lead destination, e.g.:
  //   - DealerCenter/Supergood lead API
  //   - Email notification (Resend, etc.)
  //   - Database (Neon, Supabase, ...)
  console.log("[v0] New lead received:", lead)

  return {
    status: "success",
    message: "Thanks — we received your inquiry and will be in touch shortly.",
  }
}
