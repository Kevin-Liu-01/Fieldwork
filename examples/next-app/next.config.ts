import type { NextConfig } from 'next';
import { resolve } from 'node:path';

const repositoryRoot = resolve(process.cwd(), '../..');

const nextConfig: NextConfig = {
  output: 'standalone',
  outputFileTracingRoot: repositoryRoot,
  reactStrictMode: true,
  transpilePackages: ['@kevinliu/fieldwork'],
  turbopack: {
    root: repositoryRoot
  }
};

export default nextConfig;
