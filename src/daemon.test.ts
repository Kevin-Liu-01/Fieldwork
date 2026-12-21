import { createServer } from 'node:net';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CodexAdapter } from './codexAdapter.js';
import WebSocket from 'ws';
import { copyWorkspace, startDaemon, type Daemon } from './daemon.js';
import type { DesignBrief, ServerMessage } from './protocol.js';

async function availablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') return reject(new Error('No TCP port assigned'));
      server.close(() => resolve(address.port));
    });
  });
}

function nextMessage<T extends ServerMessage['type']>(socket: WebSocket, type: T): Promise<Extract<ServerMessage, { type: T }>> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error(`Timed out waiting for ${type}`)), 2_000);
    const handler = (raw: WebSocket.RawData) => {
      const message = JSON.parse(raw.toString()) as ServerMessage;
      if (message.type !== type) return;
      clearTimeout(timeout);
      socket.off('message', handler);
      resolve(message as Extract<ServerMessage, { type: T }>);
    };
    socket.on('message', handler);
  });
}

describe('daemon', () => {
  let daemon: Daemon | undefined;
  let root: string | undefined;

  afterEach(async () => {
    vi.restoreAllMocks();
    await daemon?.close();
    if (root) rmSync(root, { recursive: true, force: true });
    daemon = undefined;
    root = undefined;
  });

  it('scopes source editing to opted-in project files and rejects invalid and stale writes',async()=>{
    root=mkdtempSync(join(tmpdir(),'design-ide-source-'));
    const port=await availablePort();
    const path=join(root,'ui.css');
    const before='main {display:grid}';
    writeFileSync(path,before);
    writeFileSync(join(root,'private.js'),'const secret = 1;');
    daemon=await startDaemon({port,projectRoot:root,agentProvider:'none',liveSources:['ui.css']});
    const call=(action:string,fields:object={},origin='http://127.0.0.1:5173')=>fetch('http://127.0.0.1:'+port+'/api/inspect',{
      method:'POST',headers:{'Content-Type':'application/json',...(origin?{Origin:origin}:{})},
      body:JSON.stringify({action,file:'ui.css',before,...fields})
    });
    expect((await call('list',{},'')).status).toBe(403);
    expect((await call('read',{},'http://example.org')).status).toBe(403);
    expect(await (await call('list')).json()).toEqual({files:['ui.css']});
    expect((await call('read',{file:'private.js'})).status).toBe(403);
    expect(await (await call('read')).json()).toEqual({text:before});
    expect((await call('format',{file:'private.js',text:before})).status).toBe(403);
    expect(await (await call('format',{text:before})).json()).toEqual({text:'main {\n  display: grid;\n}\n'});
    expect(readFileSync(path,'utf8')).toBe(before);
    expect((await call('save',{text:'.bad {'})).ok).toBe(false);
    expect(readFileSync(path,'utf8')).toBe(before);
    const text='main {display:flex}';
    expect((await call('save',{text})).ok).toBe(true);
    expect((await call('save',{text:before})).ok).toBe(false);
    expect(readFileSync(path,'utf8')).toBe(text);
  });

  it('streams only tracked drafts, appends deltas and clears an aborted revision without saving',async()=>{
    const dir=root=mkdtempSync(join(tmpdir(),'design-ide-writing-'));
    const port=await availablePort();
    writeFileSync(join(dir,'ui.css'),'a{}\n');
    vi.spyOn(CodexAdapter.prototype,'isAvailable').mockReturnValue(true);
    vi.spyOn(CodexAdapter.prototype,'warmUp').mockImplementation(()=>{});
    vi.spyOn(CodexAdapter.prototype,'send').mockImplementation((_prompt,handlers)=>{
      const diff='@@ -1 +1 @@\n-a{}\n+a{color:red}\n';
      handlers.onPatch?.('private.css',diff);
      handlers.onWriting?.({file:'private.css',text:'secret',cursor:6});
      handlers.onPatch?.('ui.css',diff);
      handlers.onWriting?.({file:'ui.css',text:'a{color:red};\n',cursor:13});
      handlers.onError('Cancelled');
    });
    daemon=await startDaemon({port,projectRoot:dir,liveSources:['ui.css']});
    const socket=new WebSocket(`ws://127.0.0.1:${port}/ws`,{origin:'http://127.0.0.1:5173'});
    await nextMessage(socket,'brief');
    const events:ServerMessage[]=[];
    socket.on('message',raw=>{
      const msg=JSON.parse(raw.toString());
      if(['agent-edit','agent-writing','agent-append'].includes(msg.type))events.push(msg);
    });
    const error=nextMessage(socket,'agent-error');
    socket.send(JSON.stringify({type:'agent-message',content:'Update the theme'}));
    await error;
    socket.close();
    expect(events).toEqual([
      {type:'agent-writing',draft:{file:'ui.css',before:'a{}\n',files:['ui.css'],text:'a{color:red}\n',cursor:12}},
      {type:'agent-append',added:';'},
      {type:'agent-writing'}
    ]);
    expect(readFileSync(join(dir,'ui.css'),'utf8')).toBe('a{}\n');
  });

  it('follows saved revisions only, including a final shell change with no edit callback',async()=>{
    const dir=root=mkdtempSync(join(tmpdir(),'design-ide-follow-'));
    const port=await availablePort();
    const path=join(dir,'ui.css');
    writeFileSync(path,'a{}\nb{}');
    vi.spyOn(CodexAdapter.prototype,'isAvailable').mockReturnValue(true);
    vi.spyOn(CodexAdapter.prototype,'warmUp').mockImplementation(()=>{});
    vi.spyOn(CodexAdapter.prototype,'send').mockImplementation((_prompt,handlers)=>{
      writeFileSync(join(dir,'private.js'),'not opted in');
      handlers.onEdit?.('private.js',1,'not opted in');
      writeFileSync(path,'a{}\nx{}\nb{}');
      handlers.onEdit?.('ui.css',1,'x{}');
      handlers.onEdit?.('ui.css',1,'x{}');
      writeFileSync(path,'a{}\nx{}\ny{}');
      handlers.onDone('Done');
    });
    daemon=await startDaemon({port,projectRoot:dir,liveSources:['ui.css']});
    const socket=new WebSocket(`ws://127.0.0.1:${port}/ws`,{origin:'http://127.0.0.1:5173'});
    await nextMessage(socket,'brief');
    const edits:ServerMessage[]=[];
    socket.on('message',raw=>{
      const msg=JSON.parse(raw.toString());
      if(msg.type==='agent-edit') edits.push(msg);
    });
    const done=nextMessage(socket,'agent-done');
    socket.send(JSON.stringify({type:'agent-message',content:'Update the theme'}));
    await done;
    socket.close();
    expect(edits).toMatchObject([
      {file:'ui.css',files:['ui.css'],text:'a{}\nx{}\nb{}',line:2,ranges:[{from:2,to:2}]},
      {file:'ui.css',text:'a{}\nx{}\ny{}',line:3,ranges:[{from:3,to:3}]}
    ]);
  });

  it('attaches a saved drawing and its targets only on explicit implementation', async () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-draw-'));
    writeFileSync(join(root, 'guide.css'), '#view { background:#87eac1; }\n#view:hover { background:#b3f6dc; }');
    const port = await availablePort();
    vi.spyOn(CodexAdapter.prototype, 'isAvailable').mockReturnValue(true);
    const run = vi.spyOn(CodexAdapter.prototype, 'send').mockImplementation((_prompt, handlers) => {
      handlers.onDone('Changed the button');
    });
    daemon = await startDaemon({port, projectRoot:root});
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, {origin:'http://127.0.0.1:5173'});
    await nextMessage(socket,'brief');
    const drawing = {
      type:'drawing-snapshot', note:'Make the button orange', url:'http://127.0.0.1:5173/#seceda',
      screenshot:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9WlDKT8AAAAASUVORK5CYII=',
      marks:[{tool:'arrow',selector:'#view',x:10,y:20,width:60,height:70}],
      styleHint:'/guide.css #view { background-color:rgb(135, 234, 193) }\n/guide.css #view:hover { background-color:rgb(179, 246, 220) }',
      viewport:{width:1440,height:900,scrollX:0,scrollY:0}
    };
    const saved = nextMessage(socket,'drawing-saved');
    socket.send(JSON.stringify(drawing));
    await saved;
    expect(run).not.toHaveBeenCalled();
    const viewer = new WebSocket(`ws://127.0.0.1:${port}/ws`, {origin:'http://127.0.0.1:5173'});
    await nextMessage(viewer,'brief');
    const mirrored = nextMessage(viewer,'session');
    const receipt = nextMessage(socket,'session');
    const done = nextMessage(socket,'agent-done');
    socket.send(JSON.stringify({...drawing,sendToAgent:true}));
    const message = (await receipt).messages[0];
    expect(await mirrored).toMatchObject({agentBusy:true, messages:[message]});
    viewer.close();
    expect((await done).content).toBe('Changed the button');
    socket.close();
    expect(run).toHaveBeenCalledTimes(1);
    const [prompt,,image] = run.mock.calls[0];
    expect(prompt).toContain('#view');
    expect(prompt).toContain('guide.css:1\n#view { background:#87eac1; }');
    expect(prompt).toContain('guide.css:2\n#view:hover { background:#b3f6dc; }');
    expect(prompt).toContain('1440');
    expect(prompt).toContain(drawing.note);
    expect(image).toMatch(/drawings[/\\]draw-.*\.png$/);
    expect(readFileSync(image!).toString('base64')).toBe(drawing.screenshot.split(',')[1]);
    expect(message.artifacts).toEqual(expect.arrayContaining([expect.objectContaining({kind:'drawing'})]));
  });

  it('separates research from edits, deduplicates sources and handles pinned context', async () => {
    root = mkdtempSync(join(tmpdir(),'design-ide-references-'));
    const port = await availablePort();
    vi.spyOn(CodexAdapter.prototype,'isAvailable').mockReturnValue(true);
    vi.spyOn(CodexAdapter.prototype,'warmUp').mockImplementation(()=>{});
    const run = vi.spyOn(CodexAdapter.prototype,'send').mockImplementation((_prompt,handlers)=>{
      handlers.onSource?.('javascript:alert(1)');
      handlers.onSource?.('https://example.com/trails','Trail guide');
      handlers.onDone('See [Trail guide](https://example.com/trails)');
    });
    daemon = await startDaemon({port,projectRoot:root,liveStylesheets:[]});
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`,{origin:'http://127.0.0.1:5173'});
    expect((await nextMessage(socket,'hello')).canExplore).toBe(true);
    const cards = nextMessage(socket,'agent-artifacts');
    const done = nextMessage(socket,'agent-done');
    socket.send(JSON.stringify({type:'agent-message',explore:true,content:'Find trail designs'}));
    expect((await cards).artifacts).toEqual([{kind:'source',label:'Trail guide',path:'https://example.com/trails'}]);
    expect((await done).artifacts).toHaveLength(1);
    expect(run.mock.calls[0][4]).toBe(true);
    const receipt = nextMessage(socket,'session');
    const viewport={width:375,height:730,scrollX:0,scrollY:132};
    socket.send(JSON.stringify({type:'agent-message',content:'Use it',context:{viewport},references:['file:///secret','https://example.com/trails']}));
    const messages = (await receipt).messages;
    expect(messages[1]).toMatchObject({role:'assistant',provider:'codex'});
    expect(messages[2].artifacts).toEqual([{kind:'source',label:'example.com',path:'https://example.com/trails'}]);
    expect(run.mock.calls[1][0]).toContain('Pinned design references');
    expect(run.mock.calls[1][0]).toContain('Viewport in CSS pixels: '+JSON.stringify(viewport));
    expect(run.mock.calls[1][0]).not.toContain('file:///secret');
    socket.close();
  });

  it('reports configured provider state without requiring an agent binary', async () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-test-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });

    const health = await fetch(`http://127.0.0.1:${port}/api/health`).then((response) => response.json()) as any;
    const config = await fetch(`http://127.0.0.1:${port}/api/design-system`).then((response) => response.json()) as any;
    const rejectedOrigin = await fetch(`http://127.0.0.1:${port}/api/health`, { headers: { Origin: 'https://malicious.example' } });
    const acceptedOrigin = await fetch(`http://127.0.0.1:${port}/api/health`, { headers: { Origin: 'http://127.0.0.1:5173' } });

    expect(health).toMatchObject({
      ok: true,
      agentProvider: 'none',
      agentAvailable: false,
      allowedOrigins: ['http://127.0.0.1:5173', 'http://localhost:5173']
    });
    expect(config.tokens['color.accent'].value).toBe('#ef4f32');
    expect(config.tokens['motion.fast'].value).toBe('100ms');
    expect(rejectedOrigin.status).toBe(403);
    expect(acceptedOrigin.headers.get('access-control-allow-origin')).toBe('http://127.0.0.1:5173');
  });

  it('rejects websocket clients from non-loopback web origins', async () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-origin-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });

    const status = await new Promise<number>((resolve, reject) => {
      const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:4173' });
      socket.once('open', () => reject(new Error('Unexpected websocket connection')));
      socket.once('unexpected-response', (_request, response) => resolve(response.statusCode ?? 0));
      socket.once('error', () => undefined);
    });

    expect(status).toBe(401);
  });

  it('promotes the immutable brief captured with a version', async () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-brief-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    const initialBrief = nextMessage(socket, 'brief');
    await new Promise<void>((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });
    await initialBrief;

    const partialBriefResponse = nextMessage(socket, 'brief');
    socket.send(JSON.stringify({ type: 'brief-update', brief: { objective: 'Partial but valid brief' } }));
    expect((await partialBriefResponse).brief).toMatchObject({
      objective: 'Partial but valid brief',
      acceptanceCriteria: [],
      fixtureIds: [],
      status: 'draft'
    });

    const briefA: DesignBrief = { id: 'brief-a', objective: 'Preserve brief A', audience: 'operators', direction: 'precise', tension: 'dense yet calm', forbidden: 'generic cards', acceptanceCriteria: ['Proof stays linked'], fixtureIds: [], status: 'locked', updatedAt: 1 };
    const briefAResponse = nextMessage(socket, 'brief');
    socket.send(JSON.stringify({ type: 'brief-update', brief: briefA }));
    await briefAResponse;

    const invalidCaptureResponse = nextMessage(socket, 'agent-error');
    socket.send(JSON.stringify({ type: 'capture-version', name: 'Invalid', url: 'http://127.0.0.1:5173', screenshot: 'not-a-png' }));
    expect((await invalidCaptureResponse).message).toContain('PNG data URL');

    const versionResponse = nextMessage(socket, 'version-saved');
    socket.send(JSON.stringify({ type: 'capture-version', name: 'Brief A iteration', url: 'http://127.0.0.1:5173', screenshot: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9WlDKT8AAAAASUVORK5CYII=' }));
    const version = (await versionResponse).version;

    const briefBResponse = nextMessage(socket, 'brief');
    socket.send(JSON.stringify({ type: 'brief-update', brief: { ...briefA, objective: 'New brief B', updatedAt: 2 } }));
    await briefBResponse;

    const promotedResponse = nextMessage(socket, 'version-updated');
    socket.send(JSON.stringify({ type: 'promote-version', id: version.id }));
    await promotedResponse;
    socket.close();

    const contract = readFileSync(join(root, 'DESIGN.md'), 'utf8');
    expect(contract).toContain('Preserve brief A');
    expect(contract).not.toContain('New brief B');
  });

  it('opens a recorded version after restart and deletes its private recording with the version',async()=>{
    root=mkdtempSync(join(tmpdir(),'fieldwork-replay-'));
    const port=await availablePort();
    const origin='http://127.0.0.1:5173';
    const start=()=>startDaemon({port,projectRoot:root,agentProvider:'none'});
    const connect=()=>new WebSocket('ws://127.0.0.1:'+port+'/ws',{origin});
    daemon=await start();
    let ws=connect();
    await nextMessage(ws,'brief');
    const saved=nextMessage(ws,'version-saved');
    ws.send(JSON.stringify({type:'capture-version',name:'Empty',url:origin,screenshot:'data:image/png;base64,AAAA'}));
    const {version}=await saved;
    expect(version.recording?.events).toBe(1);
    await daemon.close();
    daemon=await start();
    ws=connect();
    await nextMessage(ws,'brief');
    const path='http://127.0.0.1:'+port+'/api/recordings/'+version.id;
    expect((await fetch(path)).status).toBe(403);
    expect((await fetch(path,{headers:{origin}})).status).toBe(200);
    const deleted=nextMessage(ws,'version-deleted');
    ws.send(JSON.stringify({type:'delete-version',id:version.id}));
    await deleted;
    expect(existsSync(join(root,'.design-ide','recordings',version.id+'.json'))).toBe(false);
    expect((await fetch(path,{headers:{origin}})).status).toBe(404);
    ws.close();
  });

  it('persists visual-context artifacts with conversation messages', async () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-artifacts-'));
    const port = await availablePort();
    daemon = await startDaemon({ port, projectRoot: root, agentProvider: 'none' });
    const socket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    await new Promise<void>((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });

    const errorResponse = nextMessage(socket, 'agent-error');
    socket.send(JSON.stringify({
      type: 'agent-message',
      content: 'Use the selected hero as evidence.',
      context: {
        url: 'http://127.0.0.1:5173',
        selectedElement: 'main > .hero',
        pageAudit: { health: 82, tokenCoverage: 91, violations: [] },
        drawingPath: '/files/drawings/hero.png'
      }
    }));
    await errorResponse;
    socket.close();

    const restoredSocket = new WebSocket(`ws://127.0.0.1:${port}/ws`, { origin: 'http://127.0.0.1:5173' });
    const restoredSession = nextMessage(restoredSocket, 'session');
    await new Promise<void>((resolve, reject) => { restoredSocket.once('open', resolve); restoredSocket.once('error', reject); });
    const session = await restoredSession;
    restoredSocket.close();

    expect(session.messages[0]).toMatchObject({
      role: 'user',
      artifacts: [
        { kind: 'dom', label: 'selected DOM', detail: 'main > .hero' },
        { kind: 'audit', label: 'audit · 82/100' },
        { kind: 'drawing', label: 'annotation', path: '/files/drawings/hero.png' }
      ]
    });
  });

  it('snapshots a project into its local state directory without recursing', () => {
    root = mkdtempSync(join(tmpdir(), 'design-ide-snapshot-'));
    writeFileSync(join(root, 'index.html'), '<main>specimen</main>');
    mkdirSync(join(root, 'src'));
    writeFileSync(join(root, 'src', 'app.ts'), 'export const ready = true;');
    mkdirSync(join(root, 'node_modules'));
    writeFileSync(join(root, 'node_modules', 'ignored.js'), 'ignored');

    const destination = join(root, '.design-ide', 'workspaces', 'v1');
    copyWorkspace(root, destination);

    expect(existsSync(join(destination, 'index.html'))).toBe(true);
    expect(existsSync(join(destination, 'src', 'app.ts'))).toBe(true);
    expect(existsSync(join(destination, 'node_modules'))).toBe(false);
    expect(existsSync(join(destination, '.design-ide'))).toBe(false);
  });
});
