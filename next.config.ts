import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return {};

  // Local dev only: allow the Devin browser preview proxy (127.0.0.1:<port>) to use HMR and Server Actions.
  const previewOrigin = process.env.DEV_PREVIEW_ORIGIN ?? "127.0.0.1:50660";
  return {
    allowedDevOrigins: ["127.0.0.1"],
    experimental: { serverActions: { allowedOrigins: [previewOrigin] } },
  };
}
