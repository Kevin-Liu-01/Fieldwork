import { describe, expect, it } from 'vitest';
import { FIELDWORK_CAPABILITIES, formatCapabilitiesForAgent, getFieldworkCapabilities } from './fieldworkCapabilities.js';

describe('Fieldwork capability registry', () => {
  it('keeps every executable route unique and source-backed', () => {
    const ids = FIELDWORK_CAPABILITIES.map((capability) => capability.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(FIELDWORK_CAPABILITIES.length).toBeGreaterThanOrEqual(20);

    for (const capability of FIELDWORK_CAPABILITIES) {
      expect(capability.invocation.length).toBeGreaterThan(2);
      expect(capability.agentInstruction.length).toBeGreaterThan(20);
      expect(capability.outputs.length).toBeGreaterThan(0);
      expect(capability.sources.length).toBeGreaterThan(0);
      expect(capability.sources.every((source) => source.url.startsWith('https://'))).toBe(true);
    }
  });

  it('preserves registry order and formats only the selected agent loadout', () => {
    expect(getFieldworkCapabilities(['design-review', 'frontend-frontier']).map((capability) => capability.id)).toEqual([
      'frontend-frontier',
      'design-review'
    ]);

    const prompt = formatCapabilitiesForAgent(['animation-timeline', 'react-doctor']);
    expect(prompt).toContain('Animation Inventory + Timeline');
    expect(prompt).toContain('npx react-doctor@latest');
    expect(prompt).not.toContain('Frontend Frontier');
  });
});
