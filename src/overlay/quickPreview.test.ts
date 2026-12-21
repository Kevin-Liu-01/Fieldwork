import {describe, expect, it} from 'vitest';
import {quickEdits} from './quickPreview.js';

describe('instant style previews', () => {
  it('separates base and hover, button fill and text, and prefers a precise hex', () => {
    expect(quickEdits('Change this button background to #87eac1 and hover to #b3f6dc.', true))
      .toEqual({'background-color':'#87eac1'});
    expect(quickEdits('Make this button vivid orange #ff9245', true)).toEqual({'background-color':'#ff9245'});
    expect(quickEdits('Make the text white', true)).toEqual({color:'white'});
    expect(quickEdits('Make this green', false)).toEqual({color:'green'});
  });

  it('only uses known font families, including a unique extra-keystroke match', () => {
    const fonts = ['Instrument Serif', 'Georgia'];
    expect(quickEdits('Change the main font to Instrument Serif', false, fonts)).toEqual({'font-family':'"Instrument Serif"'});
    expect(quickEdits('change the main font to intstrument serif', false, fonts)).toEqual({'font-family':'"Instrument Serif"'});
    expect(quickEdits('Change the main font to Never Installed', false, fonts)).toEqual({});
    expect(quickEdits('Set the font size to 24px', false)).toEqual({'font-size':'24px'});
    expect(quickEdits('Set border-radius to 12px', true)).toEqual({'border-radius':'12px'});
  });

  it('skips ambiguous, negative or unsafe notes', () => {
    for (const note of ['Make it red on hover','Make the border green', 'Make the button not red',
      'Make it purple or blue', 'Set color to #123; } body {display:none}', 'What about blue?',
      'Change from white to blue', 'Make text 999px']) {
      expect(quickEdits(note, true)).toEqual({});
    }
  });
});
