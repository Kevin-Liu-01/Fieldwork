import { describe, expect, it } from 'vitest';
import { buildFrameGeometry } from './frameGeometry.js';

function commandSignature(path: string) {
  return path.match(/[A-Z]/g)?.join('') ?? '';
}

describe('frame geometry', () => {
  it('keeps morphing command sequences compatible across disclosure states', () => {
    const collapsed = buildFrameGeometry(1440, 900, {
      sidebarOpen: false,
      sidebarWidth: 344,
      chatOpen: false,
      chatExpanded: false
    });
    const expanded = buildFrameGeometry(1440, 900, {
      sidebarOpen: true,
      sidebarWidth: 380,
      chatOpen: true,
      chatExpanded: true
    });

    expect(commandSignature(collapsed.sidebarBay)).toBe(commandSignature(expanded.sidebarBay));
    expect(commandSignature(collapsed.bottomBay)).toBe(commandSignature(expanded.bottomBay));
  });

  it('uses curved joints and produces finite desktop and mobile paths', () => {
    for (const [width, height] of [[390, 844], [1440, 900]]) {
      const geometry = buildFrameGeometry(width, height, {
        sidebarOpen: true,
        sidebarWidth: 344,
        chatOpen: true,
        chatExpanded: false
      });
      for (const path of [geometry.navBay, geometry.titleBay, geometry.utilityBay, geometry.sidebarBay, geometry.bottomBay]) {
        expect(path).toContain('C');
        expect(path).not.toContain('NaN');
        expect(path).not.toContain('Infinity');
      }
    }
  });
});
