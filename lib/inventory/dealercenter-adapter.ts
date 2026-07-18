import type { InventoryAdapter } from "./adapter"
import type {
  FilterOptions,
  InventoryFilters,
  InventoryResult,
  Vehicle,
} from "./types"

/**
 * DealerCenter DMS adapter (via the Supergood API).
 *
 * This is a scaffold. The exact transport isn't finalized yet, so the methods
 * below outline the intended integration and throw until it's wired up.
 */
export class DealerCenterAdapter implements InventoryAdapter {
  readonly name = "dealercenter"

  constructor() {}

  private async request<T>(_path: string, _params?: Record<string, string>): Promise<T> {
    throw new Error(
      "DealerCenterAdapter.request is not implemented yet. Wire this adapter to Supergood and DealerCenter before enabling it.",
    )
  }

  private mapVehicle(_raw: Record<string, unknown>): Vehicle {
    throw new Error(
      "DealerCenterAdapter.mapVehicle is not implemented yet. Map the Supergood/DealerCenter payload to the Vehicle type here.",
    )
  }

  async getVehicles(_filters?: InventoryFilters): Promise<InventoryResult> {
    throw new Error(
      "DealerCenterAdapter.getVehicles is not implemented yet. Implement the Supergood inventory call, then map results with mapVehicle().",
    )
  }

  async getVehicleById(_id: string): Promise<Vehicle | null> {
    throw new Error(
      "DealerCenterAdapter.getVehicleById is not implemented yet. Implement the Supergood single-vehicle lookup.",
    )
  }

  async getFeaturedVehicles(_limit?: number): Promise<Vehicle[]> {
    throw new Error("DealerCenterAdapter.getFeaturedVehicles is not implemented yet.")
  }

  async getFilterOptions(): Promise<FilterOptions> {
    throw new Error("DealerCenterAdapter.getFilterOptions is not implemented yet.")
  }
}
