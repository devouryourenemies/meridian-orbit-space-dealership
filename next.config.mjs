import path from "node:path"

const githubPagesRepo = process.env.GITHUB_PAGES_REPO
const githubPagesPath = githubPagesRepo ? `/${githubPagesRepo}` : undefined

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: githubPagesPath,
  assetPrefix: githubPagesPath,
  outputFileTracingRoot: path.join(process.cwd(), "../../"),
  devIndicators: false,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
