import type { NextConfig } from "next";

/**
 * Vercel builds are exported as plain static files because this project is a
 * design preview without a backend. Local development and `next start` keep
 * the regular Next.js production server so the platform health check works.
 *
 * Do not add an `outputDirectory` to vercel.json: Vercel's Next.js preset needs
 * to find `.next/routes-manifest.json` and detect the export itself.
 */
const isVercelBuild = process.env.VERCEL === "1";

const nextConfig: NextConfig = isVercelBuild
  ? { output: "export" }
  : {};

export default nextConfig;
