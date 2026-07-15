import { describe, expect, it } from 'vitest';
import { ClaudeCodeAdapter } from './claudeCodeAdapter.js';
import { CodexAdapter } from './codexAdapter.js';

describe('agent adapters', () => {
  it('exposes provider identity and performs a real binary readiness probe', () => {
    const codex = new CodexAdapter({ cwd: process.cwd(), binary: process.execPath });
    const claude = new ClaudeCodeAdapter({ cwd: process.cwd(), binary: process.execPath });
    expect(codex.provider).toBe('codex');
    expect(claude.provider).toBe('claude');
    expect(codex.isAvailable()).toBe(true);
    expect(claude.isAvailable()).toBe(true);
  });
});
