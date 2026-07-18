export function sitePath(pathname: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""
  if (!basePath || pathname.startsWith("http")) return pathname
  return `${basePath}${pathname.startsWith("/") ? pathname : `/${pathname}`}`
}
