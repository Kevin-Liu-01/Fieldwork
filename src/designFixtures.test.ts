import { describe, expect, it } from 'vitest';
import { DESIGN_FIXTURES } from './designFixtures.js';

describe('design fixtures', () => {
  it('uses stable unique IDs and states why every source matters', () => {
    expect(new Set(DESIGN_FIXTURES.map((fixture) => fixture.id)).size).toBe(DESIGN_FIXTURES.length);
    for (const fixture of DESIGN_FIXTURES) {
      expect(fixture.url).toMatch(/^https:\/\//);
      expect(fixture.tags.length).toBeGreaterThan(1);
      expect(fixture.use.length).toBeGreaterThan(30);
    }
  });
});
