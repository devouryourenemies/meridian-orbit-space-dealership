export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatMileage(value: number): string {
  return `${new Intl.NumberFormat("en-US").format(value)} mi`
}
