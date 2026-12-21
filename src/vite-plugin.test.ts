import { describe, expect, it } from 'vitest';
import { viteAllowedOrigins, clientSources } from './vite-plugin.js';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';

describe('vite plugin origin routing', () => {
  it('uses the actual fallback port instead of the preferred Vite port', () => {
    expect(viteAllowedOrigins(5188, false, ['http://localhost:5188/'])).toEqual([
      'http://localhost:5188',
      'http://127.0.0.1:5188'
    ]);
  });
});

it('discovers a Vite client entry and its local imports without crawling unrelated files', async()=>{
  const root=realpathSync(mkdtempSync(join(tmpdir(),'design-client-')));
  const server=await createServer({root,configFile:false,server:{middlewareMode:true,hmr:false},optimizeDeps:{noDiscovery:true}});
  try {
    const files={
      'index.html':'<script type="module" src="/main.js"></script><link rel="stylesheet" href="./site.css"><script src="https://example.com/a.js"></script>',
      'site.css':'body{margin:0}', 'main.js':"import './ui.ts'; import './other.js?raw';",
      'ui.ts':'export const button=true;', 'other.js':'', 'unrelated.ts':''
    };
    for (const [name,content] of Object.entries(files)) writeFileSync(join(root,name),content);
    await server.transformRequest('/unrelated.ts');
    await server.transformRequest('/main.js');
    expect(clientSources(root,server.moduleGraph)).toEqual(['index.html','main.js','site.css','ui.ts']);
  } finally {
    await server.close();
    rmSync(root,{recursive:true,force:true});
  }
});
