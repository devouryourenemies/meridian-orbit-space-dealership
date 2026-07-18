import type { InventoryAdapter } from "./adapter"
import { mockVehicles } from "./mock-data"
import type {
  FilterOptions,
  InventoryFilters,
  InventoryResult,
  Vehicle,
} from "./types"

function applyFilters(vehicles: Vehicle[], filters: InventoryFilters = {}): Vehicle[] {
  let result = [...vehicles]

  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter((v) =>
      [v.make, v.model, v.trim, v.year.toString(), v.bodyStyle, v.exteriorColor]
        .filter(Boolean)
        .some((field) => String(field).toLowerCase().includes(q)),
    )
  }
  if (filters.make) {
    result = result.filter((v) => v.make === filters.make)
  }
  if (filters.bodyStyle) {
    result = result.filter((v) => v.bodyStyle === filters.bodyStyle)
  }
  if (filters.fuelType) {
    result = result.filter((v) => v.fuelType === filters.fuelType)
  }
  if (typeof filters.minPrice === "number") {
    result = result.filter((v) => v.price >= filters.minPrice!)
  }
  if (typeof filters.maxPrice === "number") {
    result = result.filter((v) => v.price <= filters.maxPrice!)
  }
  if (typeof filters.minYear === "number") {
    result = result.filter((v) => v.year >= filters.minYear!)
  }
  if (typeof filters.maxYear === "number") {
    result = result.filter((v) => v.year <= filters.maxYear!)
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      result.sort((a, b) => b.price - a.price)
      break
    case "mileage-asc":
      result.sort((a, b) => a.mileage - b.mileage)
      break
    case "year-desc":
      result.sort((a, b) => b.year - a.year)
      break
    case "newest":
    default:
      result.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      break
  }

  return result
}

/**
 * In-memory adapter backed by sample data. Simulates async I/O so swapping in a
 * network-backed adapter later requires no changes to callers.
 */
export class MockInventoryAdapter implements InventoryAdapter {
  readonly name = "mock"

  async getVehicles(filters?: InventoryFilters): Promise<InventoryResult> {
    const vehicles = applyFilters(mockVehicles, filters)
    return { vehicles, total: vehicles.length }
  }

  async getVehicleById(id: string): Promise<Vehicle | null> {
    return mockVehicles.find((v) => v.id === id) ?? null
  }

  async getFeaturedVehicles(limit = 3): Promise<Vehicle[]> {
    return mockVehicles.filter((v) => v.featured).slice(0, limit)
  }

  async getFilterOptions(): Promise<FilterOptions> {
    const makes = [...new Set(mockVehicles.map((v) => v.make))].sort()
    const bodyStyles = [...new Set(mockVehicles.map((v) => v.bodyStyle))].sort()
    const fuelTypes = [...new Set(mockVehicles.map((v) => v.fuelType))].sort()
    const prices = mockVehicles.map((v) => v.price)
    const years = mockVehicles.map((v) => v.year)

    return {
      makes,
      bodyStyles,
      fuelTypes,
      priceRange: { min: Math.min(...prices), max: Math.max(...prices) },
      yearRange: { min: Math.min(...years), max: Math.max(...years) },
    }
  }
}
