import { describe, expect, it } from 'vitest';
import { parseDesignSystemMarkdown } from './index.js';

describe('DESIGN.md parsing', () => {
  it('compiles token table rows into a design-system config', () => {
    const config = parseDesignSystemMarkdown(`
# Product design

## Tokens

| Token | Value | Category |
| --- | --- | --- |
| \`color.accent\` | #ef4f32 | color |
| \`space.8\` | 8px | space |
`);

    expect(config.tokens['color.accent']).toMatchObject({ value: '#ef4f32', category: 'color' });
    expect(config.tokens['space.8']).toMatchObject({ value: '8px', category: 'space' });
  });
});
