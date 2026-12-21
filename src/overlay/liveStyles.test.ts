import { describe, expect, it } from 'vitest';
import { previewCSS, rgbHex, updateDraft } from './liveStyles.js';

describe('live design drafts', () => {
  it('keeps previous checkpoints intact and resets just the selected property or element', () => {
    const heading = updateDraft({}, 'h1', 'font-size', '56px');
    const colored = updateDraft(heading, 'h1', 'color', '#efecec');
    const two = updateDraft(colored, '.hero', 'padding-inline', '20px');
    expect(updateDraft(colored, 'h1', 'color')).toEqual(heading);
    expect(heading).toEqual({'h1':{'font-size':'56px'}});
    expect(updateDraft(two, 'h1')).toEqual({'.hero':{'padding-inline':'20px'}});
    expect(previewCSS(updateDraft(heading, 'h1', 'font-size'))).toBe('');
  });

  it('omits preview priorities when handing styles off to the project', () => {
    const draft = updateDraft({}, '#title', 'letter-spacing', '-0.4px');
    expect(previewCSS(draft,true)).toContain('-0.4px !important');
    expect(previewCSS(draft,true)).toContain(':not(:where([data-design-ide]');
    expect(previewCSS(draft)).toBe('#title {\n  letter-spacing: -0.4px;\n}');
  });

  it('converts computed RGB colors without reporting a transparent fill as black', () => {
    expect(rgbHex('rgb(12, 255, 0)')).toBe('#0cff00');
    expect(rgbHex('rgba(0, 0, 0, 0)')).toBe('');
  });
});
