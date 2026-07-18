"use client"

import { useCallback, useTransition, type ChangeEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"

import type { FilterOptions } from "@/lib/inventory/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

const ANY = "any"

const sortLabels: Record<string, string> = {
  newest: "Newest arrivals",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "mileage-asc": "Mileage: Lowest",
  "year-desc": "Year: Newest",
}

function fieldClassName() {
  return "h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
}

export function FilterBar({ options }: { options: FilterOptions }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const setParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (!value || value === ANY) {
        params.delete(key)
      } else {
        params.set(key, value)
      }
      startTransition(() => {
        const query = params.toString()
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
      })
    },
    [pathname, router, searchParams],
  )

  const hasFilters = Array.from(searchParams.keys()).some((key) => key !== "sort")

  return (
    <div
      className="rounded-xl border border-border/60 bg-card p-5"
      data-pending={isPending ? "" : undefined}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Label htmlFor="search" className="mb-2 block text-xs font-medium text-muted-foreground">
            Search
          </Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Make, model, color…"
              defaultValue={searchParams.get("search") ?? ""}
              className="pl-9"
              onChange={(event: ChangeEvent<HTMLInputElement>) => setParam("search", event.target.value)}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="make" className="mb-2 block text-xs font-medium text-muted-foreground">
            Make
          </Label>
          <select
            id="make"
            value={searchParams.get("make") ?? ANY}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setParam("make", event.target.value)}
            className={fieldClassName()}
          >
            <option value={ANY}>Any make</option>
            {options.makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="bodyStyle" className="mb-2 block text-xs font-medium text-muted-foreground">
            Body style
          </Label>
          <select
            id="bodyStyle"
            value={searchParams.get("bodyStyle") ?? ANY}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setParam("bodyStyle", event.target.value)}
            className={fieldClassName()}
          >
            <option value={ANY}>Any style</option>
            {options.bodyStyles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="fuelType" className="mb-2 block text-xs font-medium text-muted-foreground">
            Fuel type
          </Label>
          <select
            id="fuelType"
            value={searchParams.get("fuelType") ?? ANY}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setParam("fuelType", event.target.value)}
            className={fieldClassName()}
          >
            <option value={ANY}>Any fuel</option>
            {options.fuelTypes.map((fuel) => (
              <option key={fuel} value={fuel}>
                {fuel}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="maxPrice" className="mb-2 block text-xs font-medium text-muted-foreground">
            Max price
          </Label>
          <select
            id="maxPrice"
            value={searchParams.get("maxPrice") ?? ANY}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setParam("maxPrice", event.target.value)}
            className={fieldClassName()}
          >
            <option value={ANY}>No limit</option>
            <option value="40000">Under $40,000</option>
            <option value="50000">Under $50,000</option>
            <option value="60000">Under $60,000</option>
            <option value="80000">Under $80,000</option>
          </select>
        </div>

        <div>
          <Label htmlFor="sort" className="mb-2 block text-xs font-medium text-muted-foreground">
            Sort by
          </Label>
          <select
            id="sort"
            value={searchParams.get("sort") ?? "newest"}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => setParam("sort", event.target.value)}
            className={fieldClassName()}
          >
            {Object.entries(sortLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-4 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => startTransition(() => router.replace(pathname, { scroll: false }))}
          >
            <X className="size-4" />
            Clear filters
          </Button>
        </div>
      )}
    </div>
  )
}
