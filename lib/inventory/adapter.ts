import type {
  FilterOptions,
  InventoryFilters,
  InventoryResult,
  Vehicle,
} from "./types"

/**
 * The contract every inventory source must satisfy.
 *
 * Swap implementations without touching UI code:
 *   - MockInventoryAdapter    -> local sample data (default while scaffolding)
 *   - DealerCenterAdapter     -> live DealerCenter DMS data via the Supergood API
 *
 * The active adapter is selected in `lib/inventory/index.ts` based on env vars.
 */
export interface InventoryAdapter {
  /** Human-readable name, useful for logging/diagnostics. */
  readonly name: string

  /** List vehicles, applying optional filters and sorting. */
  getVehicles(filters?: InventoryFilters): Promise<InventoryResult>

  /** Fetch a single vehicle by its source id. Returns null if not found. */
  getVehicleById(id: string): Promise<Vehicle | null>

  /** A small set of featured vehicles for the homepage. */
  getFeaturedVehicles(limit?: number): Promise<Vehicle[]>

  /** Aggregated options for building filter controls. */
  getFilterOptions(): Promise<FilterOptions>
}
