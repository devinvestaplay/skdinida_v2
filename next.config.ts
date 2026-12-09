import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  output: 'standalone',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default function config(phase: string): NextConfig {
  return {
    ...nextConfig,
    // Keep production builds from overwriting a running dev server's modules.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  };
}
