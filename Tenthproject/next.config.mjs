import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Monorepo: trace deps from repo root so .next matches hoisted node_modules (Vercel + stage:vercel).
    outputFileTracingRoot: path.join(__dirname, ".."),
  },
};

export default nextConfig;
