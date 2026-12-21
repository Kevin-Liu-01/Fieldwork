import {describe,expect,it} from 'vitest';
import {normalizeColor,contrast} from './elementChecks.js';
import {checkCSS} from './overlay/sourceEditor.js';

describe('inspector',()=>{
  it('matches computed RGB to hex tokens without stripping transparency',()=>{
    expect(normalizeColor('rgb(17, 170, 255)')).toBe(normalizeColor('#1AF'));
    expect(normalizeColor('rgba(17, 170, 255, 0.3)')).not.toBe('#11aaff');
  });
  it('computes solid text contrast and withholds indeterminate results',()=>{
    expect(contrast('rgb(28, 41, 26)','#ff9245')).toBeCloseTo(6.84,2);
    expect(contrast('#fff','#000')).toBe(21);
    expect(contrast('#fff','rgba(0, 0, 0, 0.25)')).toBeUndefined();
  });
  it('distinguishes a valid stylesheet from an unfinished rule',()=>{
    expect(checkCSS('@media (max-width:680px) { #view { color:var(--ink); } }')).toBe('');
    expect(checkCSS('a { color:red; }\n#view {')).toContain('line 2');
  });
});
