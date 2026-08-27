import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { detectFramework, initializeProject, parseCliArguments } from './cli.js';

function project(): string {
  return mkdtempSync(join(tmpdir(), 'fieldwork-cli-'));
}

describe('Fieldwork CLI onboarding', () => {
  it('parses commands, repeated origins, and runtime controls', () => {
    const result = parseCliArguments([
      'attach', '--root', 'app', '--port=9988', '--origin', 'http://localhost:3000',
      '--origin=http://127.0.0.1:3000', '--agent', 'claude', '--model', 'sonnet'
    ], '/workspace');
    expect(result).toMatchObject({
      command: 'attach',
      root: '/workspace/app',
      port: 9988,
      origins: ['http://localhost:3000', 'http://127.0.0.1:3000'],
      agent: 'claude',
      model: 'sonnet'
    });
  });

  it('detects Vite and Next projects', () => {
    const vite = project();
    writeFileSync(join(vite, 'package.json'), JSON.stringify({ devDependencies: { vite: '^7' } }));
    expect(detectFramework(vite)).toBe('vite');

    const next = project();
    mkdirSync(join(next, 'src'));
    writeFileSync(join(next, 'package.json'), JSON.stringify({ dependencies: { next: '^15' } }));
    expect(detectFramework(next)).toBe('next');
  });

  it('creates a non-destructive project config with runtime defaults', () => {
    const root = project();
    writeFileSync(join(root, 'package.json'), JSON.stringify({ devDependencies: { vite: '^7' } }));
    const first = initializeProject(root, ['http://localhost:4173']);
    const second = initializeProject(root, ['http://ignored.test']);
    const config = JSON.parse(readFileSync(first.path, 'utf8')) as any;

    expect(first.created).toBe(true);
    expect(second.created).toBe(false);
    expect(first.framework).toBe('vite');
    expect(config.runtime).toEqual({ port: 9876, origins: ['http://localhost:4173'], agent: 'none' });
    expect(config.tokens['color.accent'].value).toBe('#ef4f32');
  });
});
