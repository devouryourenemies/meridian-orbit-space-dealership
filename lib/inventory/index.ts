import type { InventoryAdapter } from "./adapter"
import { DealerCenterAdapter } from "./dealercenter-adapter"
import { MockInventoryAdapter } from "./mock-adapter"

export type { InventoryAdapter } from "./adapter"
export * from "./types"

/**
 * Chooses the active inventory source at runtime.
 *
 * Default is the mock adapter. Set `INVENTORY_SOURCE=dealercenter` (plus the
 * Supergood credentials) to switch to live DealerCenter data. Because both
 * implement `InventoryAdapter`, no UI/page code changes when you flip this.
 */
let cached: InventoryAdapter | null = null

function createAdapter(): InventoryAdapter {
  const source = process.env.INVENTORY_SOURCE ?? "mock"

  if (source === "dealercenter") {
    const baseUrl = process.env.SUPERGOOD_API_BASE_URL
    const apiKey = process.env.SUPERGOOD_API_KEY
    const dealerId = process.env.DEALERCENTER_DEALER_ID

    if (!baseUrl || !apiKey || !dealerId) {
      throw new Error(
        "INVENTORY_SOURCE=dealercenter requires SUPERGOOD_API_BASE_URL, SUPERGOOD_API_KEY, and DEALERCENTER_DEALER_ID.",
      )
    }

    return new DealerCenterAdapter({ baseUrl, apiKey, dealerId })
  }

  return new MockInventoryAdapter()
}

export function getInventoryAdapter(): InventoryAdapter {
  if (!cached) {
    cached = createAdapter()
  }
  return cached
}
