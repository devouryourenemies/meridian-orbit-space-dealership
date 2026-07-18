/**
 * Domain types for dealership inventory.
 *
 * These are the app-facing shapes. Adapters (mock, DealerCenter via Supergood,
 * etc.) are responsible for mapping their raw payloads into these types so the
 * rest of the app never depends on a specific data source.
 */

export type FuelType = "Gasoline" | "Diesel" | "Hybrid" | "Electric"
export type Transmission = "Automatic" | "Manual"
export type BodyStyle = "Sedan" | "SUV" | "Truck" | "Coupe" | "Van" | "Convertible"
export type VehicleStatus = "available" | "pending" | "sold"

export interface VehiclePhoto {
  url: string
  alt: string
}

export interface Vehicle {
  /** Stable unique id from the source system (DealerCenter stock number, etc.) */
  id: string
  vin: string
  stockNumber: string
  year: number
  make: string
  model: string
  trim?: string
  bodyStyle: BodyStyle
  price: number
  mileage: number
  exteriorColor: string
  interiorColor: string
  fuelType: FuelType
  transmission: Transmission
  drivetrain: string
  engine: string
  mpgCity?: number
  mpgHighway?: number
  status: VehicleStatus
  featured: boolean
  description: string
  features: string[]
  photos: VehiclePhoto[]
  createdAt: string
}

export interface InventoryFilters {
  search?: string
  make?: string
  bodyStyle?: BodyStyle
  minPrice?: number
  maxPrice?: number
  minYear?: number
  maxYear?: number
  fuelType?: FuelType
  sort?: InventorySort
}

export type InventorySort =
  | "newest"
  | "price-asc"
  | "price-desc"
  | "mileage-asc"
  | "year-desc"

export interface InventoryResult {
  vehicles: Vehicle[]
  total: number
}

/**
 * Aggregated options used to populate filter controls in the UI. Computed from
 * the current inventory so the filters always reflect what is actually in stock.
 */
export interface FilterOptions {
  makes: string[]
  bodyStyles: BodyStyle[]
  fuelTypes: FuelType[]
  priceRange: { min: number; max: number }
  yearRange: { min: number; max: number }
}
