import { describe, expect, it, vi } from 'vitest';
import { ClaudeCodeAdapter } from './claudeCodeAdapter.js';
import { CodexAdapter } from './codexAdapter.js';
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

describe('agent adapters', () => {
  it.skipIf(process.platform === 'win32')('keeps a warm style thread after conflicts and streams full turns separately', async () => {
    const cwd = mkdtempSync(join(tmpdir(), 'design-ide-rpc-'));
    const binary = join(cwd, 'stand-in');
    const adapter = new CodexAdapter({cwd,binary});
    try {
      writeFileSync(binary, `#!/usr/bin/env node
const emit = event => console.log(JSON.stringify(event));
require('node:readline').createInterface({input:process.stdin}).on('line', line => {
  const {id,method,params} = JSON.parse(line);
  if (!id) return;
  require('node:fs').appendFileSync('calls',line+'\\n');
  if (method === 'thread/start') return emit({id,result:{thread:{id:params.sandbox}}});
  emit({id,result:{}});
  if (method !== 'turn/start') return;
  const threadId = params.threadId;
  const event = (method,extra) => emit({method,params:{threadId,...extra}});
  const chunks = threadId === 'read-only' ? ['#00','ff00'] : ['Ed','ited'];
  for (const delta of chunks) event('item/agentMessage/delta',{itemId:'msg',delta});
  event('item/completed',{item:{type:'agentMessage',id:'msg',text:chunks.join('')}});
  event('turn/completed',{turn:{status:'completed'}});
});`,{mode:0o700});
      const chunks:string[] = [];
      const patch = {file:'a.css',prompt:'quick',apply:vi.fn((value:string) => {
        if (value !== '#00ff00') throw new Error('Bad patch');
        return {message:'Saved',saved:{file:'a.css',target:'#cta',property:'color',value}};
      })};
      patch.apply.mockImplementationOnce(() => { throw new Error('Conflict'); });
      const send = (quick:boolean) => new Promise<string>((resolve,reject) => adapter.send('full',{
        onChunk: text => chunks.push(text), onDone: resolve, onError: reject
      },'sketch.png',quick ? patch : undefined));
      adapter.warmUp();
      await expect(send(true)).rejects.toBe('Conflict');
      adapter.warmUp();
      expect(await send(true)).toBe('Saved');
      expect(await send(false)).toBe('Edited');
      expect(chunks).toEqual(['Ed','ited']);
      expect(adapter.busy).toBe(false);
      const calls = readFileSync(join(cwd,'calls'),'utf8').trim().split('\n').map(line=>JSON.parse(line));
      expect(calls.map(c=>c.method)).toEqual(['initialize','thread/start','turn/start','turn/start','thread/start','turn/start']);
      expect(calls[2].params).toMatchObject({threadId:'read-only',input:[{text:'quick'}]});
      expect(calls[5].params).toMatchObject({threadId:'workspace-write',input:[{text:'full'},{path:'sketch.png'}]});
    } finally {
      adapter.abort();
      rmSync(cwd,{recursive:true,force:true});
    }
  });

  it.skipIf(process.platform === 'win32')('releases a completed turn before CLI cleanup and handles terminal failures once', async () => {
    const cwd = mkdtempSync(join(tmpdir(), 'design-ide-terminal-'));
    try {
      const binary = join(cwd, 'stand-in');
      writeFileSync(binary, `#!/usr/bin/env node
const fs = require('node:fs');
const emit = event => console.log(JSON.stringify(event));
if (process.argv.at(-1).endsWith('fail')) {
  emit({type:'turn.failed', error:{message:'Could not patch'}});
} else {
  emit({type:'item.started', item:{type:'file_change'}});
  emit({type:'item.completed', item:{type:'file_change',status:'completed'}});
  emit({type:'turn.completed'});
  setTimeout(() => fs.writeFileSync('shutdown', ''), 350);
}`);
      chmodSync(binary, 0o700);
      const adapter = new CodexAdapter({cwd, binary});
      const events: string[] = [];
      const send = (request: string) => new Promise<void>(resolve => adapter.send(request, {
        onActivity: phase => { events.push(phase); },
        onChunk: () => {},
        onDone: () => { events.push('done'); resolve(); },
        onError: message => { events.push(message); resolve(); }
      }));
      await send('edit');
      expect(adapter.busy).toBe(false);
      expect(existsSync(join(cwd, 'shutdown'))).toBe(false);
      await send('fail');
      await vi.waitFor(() => expect(existsSync(join(cwd, 'shutdown'))).toBe(true));
      expect(events).toEqual(['editing','changed','done','Could not patch']);
    } finally {
      rmSync(cwd, {recursive:true, force:true});
    }
  });
  it.skipIf(process.platform === 'win32')('attaches an image on initial and resumed Codex executions', async () => {
    const cwd = mkdtempSync(join(tmpdir(),'design-ide-cli-'));
    try {
      const binary = join(cwd,'stand-in');
      writeFileSync(binary, `#!/usr/bin/env node
require('fs').appendFileSync('calls', JSON.stringify(process.argv.slice(2))+'\\n');
console.log(JSON.stringify({type:'thread.started',thread_id:'mock-session'}));
console.log(JSON.stringify({type:'item.completed',item:{type:'agent_message',text:'Checking styles.'}}));
if (process.argv.at(-1).endsWith('simulate failure')) process.exitCode = 1;
else
console.log(JSON.stringify({type:'item.completed',item:{type:'agent_message',text:'done'}}));`);
      chmodSync(binary,0o700);
      const adapter = new CodexAdapter({cwd, binary});
      const file = join(cwd,'my sketch.png');
      const chunks: string[] = [];
      const submit = (prompt = 'Use my sketch') => new Promise<string>((resolve,reject) =>
        adapter.send(prompt,{onChunk:text=>chunks.push(text), onDone:resolve, onError:reject},file));
      expect(await submit()).toBe('Checking styles.\n\ndone');
      expect(chunks.join('')).toBe('Checking styles.\n\ndone');
      expect(await submit()).toBe('Checking styles.\n\ndone');
      await expect(submit('simulate failure')).rejects.toContain('exited with code 1');
      const calls = readFileSync(join(cwd,'calls'),'utf8').trim().split('\n').map(line=>JSON.parse(line));
      expect(calls[0]).toEqual(expect.arrayContaining(['-s','workspace-write','--image',file]));
      expect(calls[0]).toContain('model_reasoning_effort="low"');
      expect(calls[1].slice(0,-1)).toEqual(['exec','resume','--json','-c','model_reasoning_effort="low"','--image',file,'--','mock-session']);
    } finally {
      rmSync(cwd,{recursive:true,force:true});
    }
  });
  it('exposes provider identity and performs a real binary readiness probe', () => {
    const codex = new CodexAdapter({ cwd: process.cwd(), binary: process.execPath });
    const claude = new ClaudeCodeAdapter({ cwd: process.cwd(), binary: process.execPath });
    expect(codex.provider).toBe('codex');
    expect(claude.provider).toBe('claude');
    expect(codex.isAvailable()).toBe(true);
    expect(claude.isAvailable()).toBe(true);
  });
});
