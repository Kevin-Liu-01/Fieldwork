import { describe, expect, it } from 'vitest';
import { viteAllowedOrigins } from './vite-plugin.js';

describe('vite plugin origin routing', () => {
  it('uses the actual fallback port instead of the preferred Vite port', () => {
    expect(viteAllowedOrigins(5188, false, ['http://localhost:5188/'])).toEqual([
      'http://localhost:5188',
      'http://127.0.0.1:5188'
    ]);
  });
});
