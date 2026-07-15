import { describe, expect, it } from 'vitest';
import { COMPONENT_LIBRARIES, getComponentLibrariesFor } from './componentLibrary-v2.js';

describe('component library routing', () => {
  it('has unique named sources ordered by a bounded tier', () => {
    expect(new Set(COMPONENT_LIBRARIES.map((library) => library.name)).size).toBe(COMPONENT_LIBRARIES.length);
    expect(COMPONENT_LIBRARIES.every((library) => library.tier >= 1 && library.tier <= 5)).toBe(true);
  });

  it('routes common primitives to accessible foundations first', () => {
    const button = getComponentLibrariesFor('button');
    expect(button.length).toBeGreaterThan(0);
    expect(button[0].tier).toBe(1);
    expect(button.map((library) => library.name)).toContain('Radix UI');
  });
});
