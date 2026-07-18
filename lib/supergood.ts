import { fallbackInventory, type DealershipVehicle } from "@/data/dealership"

export type InventoryLoadResult = {
  vehicles: DealershipVehicle[]
  source: "supergood" | "fallback"
  error?: string
}

type RawRecord = Record<string, unknown>

const apiBaseUrl = process.env.NEXT_PUBLIC_SUPERGOOD_API_BASE_URL?.replace(/\/+$/, "") ?? ""
const inventoryPath = process.env.NEXT_PUBLIC_SUPERGOOD_INVENTORY_PATH ?? "/inventory"

function toText(value: unknown): string | undefined {
  if (typeof value === "string") return value.trim() || undefined
  if (typeof value === "number" && Number.isFinite(value)) return value.toString()
  if (typeof value === "boolean") return value ? "true" : "false"
  return undefined
}

function pickArray(payload: unknown): RawRecord[] {
  if (Array.isArray(payload)) {
    return payload.filter((item): item is RawRecord => Boolean(item) && typeof item === "object")
  }

  if (!payload || typeof payload !== "object") return []

  const record = payload as RawRecord
  for (const key of ["vehicles", "inventory", "data", "items", "results"] as const) {
    const value = record[key]
    if (Array.isArray(value)) {
      return value.filter((item): item is RawRecord => Boolean(item) && typeof item === "object")
    }
  }

  return []
}

function normalizeVehicle(record: RawRecord, index: number): DealershipVehicle {
  const year = Number(record.year ?? record.modelYear ?? record.vehicleYear)
  const priceValue = toText(record.price ?? record.retailPrice ?? record.listPrice ?? record.internetPrice) ?? "$—"
  const mileageValue = toText(record.mileage ?? record.odometer ?? record.odo) ?? "— mi"
  const make = toText(record.make ?? record.manufacturer) ?? "Unknown"
  const model = toText(record.model) ?? "Inventory"
  const trim = toText(record.trim ?? record.submodel ?? record.grade)
  const status = toText(record.status ?? record.availability ?? record.inventoryStatus) ?? "Available"
  const stockNumber = toText(record.stockNumber ?? record.stock ?? record.stockNo)
  const drivetrain = toText(record.drivetrain ?? record.driveType)
  const transmission = toText(record.transmission ?? record.gearbox)
  const fuel = toText(record.fuel ?? record.fuelType)
  const photoUrl = toText(record.photoUrl ?? record.imageUrl ?? record.image ?? record.primaryImageUrl)
  const sourceTag = toText(record.sourceTag ?? record.badge ?? record.category)

  return {
    id: toText(record.id ?? record.vin ?? record.stockNumber) ?? `vehicle-${index}`,
    year: Number.isFinite(year) && year > 0 ? year : new Date().getFullYear(),
    make,
    model,
    trim,
    price: priceValue,
    mileage: mileageValue,
    status,
    stockNumber,
    drivetrain,
    transmission,
    fuel,
    photoUrl,
    sourceTag,
  }
}

export async function loadInventory(limit = 6): Promise<InventoryLoadResult> {
  if (!apiBaseUrl) {
    return { vehicles: fallbackInventory.slice(0, limit), source: "fallback" }
  }

  try {
    const url = new URL(inventoryPath, `${apiBaseUrl}/`)
    url.searchParams.set("limit", String(limit))

    const response = await fetch(url.toString(), {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      return { vehicles: fallbackInventory.slice(0, limit), source: "fallback", error: `HTTP ${response.status}` }
    }

    const payload = await response.json()
    const vehicles = pickArray(payload).map(normalizeVehicle).slice(0, limit)

    if (vehicles.length === 0) {
      return { vehicles: fallbackInventory.slice(0, limit), source: "fallback", error: "No inventory records returned" }
    }

    return { vehicles, source: "supergood" }
  } catch (error) {
    return {
      vehicles: fallbackInventory.slice(0, limit),
      source: "fallback",
      error: error instanceof Error ? error.message : "Unknown inventory fetch error",
    }
  }
}
